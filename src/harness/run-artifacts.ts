import { randomUUID } from 'node:crypto';
import { constants } from 'node:fs';
import { lstat, open, realpath } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { CONFIRMED_ITEMS_FILE_SUFFIX, CONFIRMED_ITEMS_MEDIA_TYPE } from '../domain/confirmed-items.js';
import { matchesPath } from '../domain/path-policy.js';
import type { ToolExecution } from '@deepseek-ai/dsh-tools';
import type { PermissionsModule, RunArtifact } from '../domain/types.js';

const PROJECT_SOURCE_PATHS: PermissionsModule = { allowedTools: [], readPaths: ['**'], writePaths: ['**'], allowShell: true, allowNetwork: true };

function within(root: string, path: string): boolean {
  const local = relative(root, path);
  return local === '' || (!local.startsWith(`..${sep}`) && local !== '..' && !isAbsolute(local));
}

/** Resolve every existing parent and deny symlinks, including aliases back into the project. */
export async function resolveProjectPath(rootPath: string, requested: string, permissions: readonly PermissionsModule[], mode: 'read' | 'write'): Promise<string> {
  const root = await realpath(rootPath);
  if (!requested || isAbsolute(requested) || requested.includes('\0') || requested.includes('\\')) throw new Error('只能使用项目内相对路径');
  const target = resolve(root, requested);
  if (!within(root, target) || target === root) throw new Error('路径超出项目范围');
  const local = relative(root, target).split(sep).join('/');
  const key = mode === 'read' ? 'readPaths' : 'writePaths';
  if (!permissions.every(permission => permission[key].some(pattern => matchesPath(local, pattern)))) throw new Error(`路径未获${mode === 'read' ? '读取' : '写入'}授权：${local}`);
  let current = root;
  for (const segment of local.split('/')) {
    current = resolve(current, segment);
    try {
      const info = await lstat(current);
      if (info.isSymbolicLink()) throw new Error('员工文件工具不跟随符号链接');
      if (!within(root, await realpath(current))) throw new Error('路径超出项目范围');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT' || mode === 'read') throw error;
    }
  }
  return target;
}

type ArtifactChange = Omit<RunArtifact, 'id' | 'title'> & { title?: string };
type ArtifactChanges = Map<string, ArtifactChange | null>;
const noSnapshot = (reason: string): Pick<RunArtifact, 'mediaType'> => ({ mediaType: `application/octet-stream; x-graph-horses-snapshot=unavailable-${reason}` });
const binaryExtension = /\.(?:png|jpe?g|gif|webp|avif|pdf|zip|tgz|gz|woff2?|ttf|mp[34]|mov|docx?|xlsx?|pptx?|exe|dylib|so|sqlite3?)$/i;

/** Enforce the byte limit on the actual read, including files that grow after stat(). */
async function readBounded(target: string, maximum: number, signal?: AbortSignal): Promise<Buffer | 'non-file' | 'too-large' | 'changed'> {
  signal?.throwIfAborted();
  const file = await open(target, constants.O_RDONLY | constants.O_NOFOLLOW);
  try {
    const before = await file.stat();
    if (!before.isFile()) return 'non-file';
    if (before.size > maximum) return 'too-large';
    const buffer = Buffer.alloc(before.size + 1);
    let offset = 0;
    while (offset < buffer.length) {
      signal?.throwIfAborted();
      const { bytesRead } = await file.read(buffer, offset, buffer.length - offset, offset);
      if (!bytesRead) break;
      offset += bytesRead;
    }
    const after = await file.stat();
    signal?.throwIfAborted();
    if (offset > maximum) return 'too-large';
    if (before.size !== offset || after.size !== offset || after.mtimeMs !== before.mtimeMs) return 'changed';
    return buffer.subarray(0, offset);
  } finally { await file.close(); }
}

/** Apply on the latest store revision, preserving existing artifact identity and order. */
export function applyArtifactChanges(current: readonly RunArtifact[], changes: ArtifactChanges): RunArtifact[] {
  const pending = new Map(changes);
  const artifacts: RunArtifact[] = [];
  for (const item of current) {
    if (!item.path || !pending.has(item.path)) { artifacts.push(item); continue; }
    const change = pending.get(item.path);
    pending.delete(item.path);
    if (change) artifacts.push({ ...change, id: item.id, title: change.title ?? item.title ?? item.path });
  }
  for (const [path, change] of pending) {
    if (change) artifacts.push({ ...change, id: randomUUID(), title: change.title ?? path });
  }
  return artifacts;
}

export class ProjectFiles {
  constructor(private readonly root: string, private readonly maxFileBytes: number, private readonly authorize: () => void) {}

  async readFile(path: string, signal: AbortSignal): Promise<string> {
    this.authorize();
    const target = await resolveProjectPath(this.root, path, [PROJECT_SOURCE_PATHS], 'read');
    const result = await readBounded(target, this.maxFileBytes, signal);
    if (result === 'changed') throw new Error('读取期间项目文件已变更，请重试');
    if (typeof result === 'string') throw new Error('仅可读取大小受限的普通文本文件');
    return result.toString('utf8');
  }

  async deliver(path: string): Promise<Pick<RunArtifact, 'content' | 'mediaType'>> {
    const target = await resolveProjectPath(this.root, path, [PROJECT_SOURCE_PATHS], 'read');
    if (!(await lstat(target)).isFile()) throw new Error('交付路径必须是已存在的普通项目文件');
    return this.snapshotArtifact(path);
  }

  /** Record real native writes/presentations before the tool settles, not from model prose. */
  async nativeChanges(exec: Pick<ToolExecution, 'name' | 'arguments' | 'host'>, value: unknown): Promise<ArtifactChanges> {
    // Non-local tools resolve paths on their bound host, outside this project.
    if (exec.host !== undefined) return new Map();
    const args = exec.arguments as Record<string, unknown>;
    const result = value as { after?: string; operations?: Array<{
      status: string; changes?: Array<{ path: string; after: string | null }>;
    }> } | undefined;
    // Patch commit reports may contain completed changes before a later operation fails.
    const files: Array<{ path: string; description?: string; after?: string | null }> =
      exec.name === 'apply_patch' ? (result?.operations ?? []).flatMap(operation =>
        operation.status === 'completed' || operation.status === 'failed' ? operation.changes ?? [] : [])
      : exec.name === 'present' ? args.files as Array<{ path: string; description?: string }>
      : [{ path: args.file_path as string, after: result?.after }];
    const root = await realpath(this.root);
    const changes = new Map<string, ArtifactChange | null>();
    for (const file of files) {
      const requested = resolve(root, file.path);
      const target = await realpath(requested).catch(() => requested);
      if (!within(root, target) || target === root) continue;
      const path = relative(root, target).split(sep).join('/');
      if (file.after === null) { changes.set(path, null); continue; }
      const snapshot = typeof file.after === 'string'
        ? this.textArtifactSnapshot(path, Buffer.from(file.after, 'utf8'))
        : await this.snapshotArtifact(path);
      changes.set(path, { path, title: file.description, ...snapshot });
    }
    return changes;
  }

  private textArtifactSnapshot(local: string, bytes: Uint8Array): Pick<RunArtifact, 'content' | 'mediaType'> {
    if (binaryExtension.test(local)) return noSnapshot('binary');
    if (bytes.byteLength > Math.min(this.maxFileBytes, 100_000)) return noSnapshot('too-large');
    let content: string;
    try { content = new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
    catch { return noSnapshot('binary'); }
    if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(content)) return noSnapshot('binary');
    return { content, mediaType: local.endsWith(CONFIRMED_ITEMS_FILE_SUFFIX) ? CONFIRMED_ITEMS_MEDIA_TYPE : local.endsWith('.md') ? 'text/markdown' : 'text/plain' };
  }

  /** Historical text is copied at the real tool boundary, with a bounded strict UTF-8 decode. */
  private async snapshotArtifact(local: string): Promise<Pick<RunArtifact, 'content' | 'mediaType'>> {
    if (binaryExtension.test(local)) return noSnapshot('binary');
    try {
      this.authorize();
      const target = await resolveProjectPath(this.root, local, [PROJECT_SOURCE_PATHS], 'read');
      const result = await readBounded(target, Math.min(this.maxFileBytes, 100_000));
      return typeof result === 'string' ? noSnapshot(result) : this.textArtifactSnapshot(local, result);
    } catch { return noSnapshot('unreadable'); }
  }
}
