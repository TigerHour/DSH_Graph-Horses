import { spawn, type ChildProcess } from 'node:child_process';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

type Format = 'pdf' | 'docx';
type Limits = { maxFileBytes: number; maxReadingBytes: number; parseTimeoutMs: number };
type Reading = { text: string; warnings: string[]; pageCount?: number };
const entry = fileURLToPath(new URL('./document-parser.cjs', import.meta.url));

// Parsing can load native code. A crash during native module teardown must not
// terminate DSH. Bound concurrent processes across all libraries in this Host.
let active = 0;
const waiting = new Set<() => void>();
function acquire(signal?: AbortSignal): Promise<void> {
  signal?.throwIfAborted();
  if (active < 2) { active++; return Promise.resolve(); }
  return new Promise((resolve, reject) => {
    const cancel = () => { waiting.delete(start); reject(signal!.reason); };
    const start = () => { waiting.delete(start); signal?.removeEventListener('abort', cancel); resolve(); };
    waiting.add(start);
    signal?.addEventListener('abort', cancel, { once: true });
  });
}
function release(): void {
  const next = waiting.values().next().value;
  if (next) next();
  else active--;
}

// Do not propagate Node preload flags, account credentials or provider settings.
function childEnvironment(): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = { ELECTRON_RUN_AS_NODE: '1' };
  for (const key of ['SystemRoot', 'WINDIR', 'TEMP', 'TMP', 'TMPDIR', 'LANG', 'LC_ALL']) {
    if (process.env[key]) env[key] = process.env[key];
  }
  return env;
}

export async function parseDocument(format: Format, bytes: Buffer, limits: Limits, signal?: AbortSignal): Promise<Reading> {
  if (!bytes.length || bytes.length > limits.maxFileBytes) throw new Error('文档大小无效');
  await acquire(signal);
  try {
    signal?.throwIfAborted();
    const child = spawn(process.execPath, [
      '--max-old-space-size=192', '--max-semi-space-size=10', entry, format, String(limits.maxReadingBytes),
    ], {
      cwd: dirname(entry), stdio: ['pipe', 'ignore', 'ignore', 'ipc'], windowsHide: true, env: childEnvironment(),
    });
    return await collectDocument(child, format, bytes, limits, signal);
  } finally { release(); }
}

/** Do not publish a reply sent just before an abnormal exit. Always reap the child. */
export function collectDocument(child: ChildProcess, format: Format, bytes: Buffer, limits: Limits, signal?: AbortSignal): Promise<Reading> {
  return new Promise((resolve, reject) => {
    const label = format.toUpperCase();
    let reply: unknown, failure: unknown;
    const stop = (error: unknown) => {
      if (failure) return;
      failure = error;
      if (child.exitCode === null && child.signalCode === null && child.pid) child.kill('SIGKILL');
    };
    const abort = () => stop(signal?.reason ?? new Error('文档解析已取消'));
    const timeout = setTimeout(() => stop(new Error(`${label} 解析超过 ${limits.parseTimeoutMs / 1000} 秒上限，已停止`)), limits.parseTimeoutMs);
    child.once('error', stop);
    child.stdin?.once('error', stop);
    child.on('message', value => {
      if (reply !== undefined) stop(new Error('文档解析返回重复结果'));
      else reply = value;
    });
    child.once('close', (code, cause) => {
      clearTimeout(timeout);
      signal?.removeEventListener('abort', abort);
      if (failure) { reject(failure); return; }
      if (code !== 0 || !reply || typeof reply !== 'object') {
        reject(new Error(`${label} 解析进程提前结束 (${cause ?? code})`)); return;
      }
      const result = reply as Partial<Reading> & { error?: unknown };
      if (typeof result.error === 'string') { reject(new Error(`${label} 解析失败：${result.error}`)); return; }
      const { text, warnings, pageCount } = result;
      if (typeof text !== 'string' || !text.trim() || Buffer.byteLength(text) > limits.maxReadingBytes
        || !Array.isArray(warnings) || warnings.length > 20 || warnings.some(w => typeof w !== 'string' || w.length > 512)
        || (format === 'pdf' ? !Number.isSafeInteger(pageCount) || pageCount! < 1 || pageCount! > 300 : pageCount !== undefined)) {
        reject(new Error('文档未返回有效的有界正文')); return;
      }
      resolve({ text, warnings, pageCount });
    });
    signal?.addEventListener('abort', abort, { once: true });
    if (signal?.aborted) abort();
    else child.stdin?.end(bytes);
  });
}
