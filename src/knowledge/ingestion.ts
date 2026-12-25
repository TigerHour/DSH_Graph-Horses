import { createHash } from 'node:crypto';
import { extname } from 'node:path';
import { parseDocument } from './document-process.js';
import { normalizeKnowledgeCategory, type KnowledgeSourceCategory, type KnowledgeUploadFile } from './library-api.js';
import type { KnowledgeInput } from './types.js';

export const KNOWLEDGE_UPLOAD_LIMITS = { maxFileBytes: 6_291_456, maxUploadBytes: 12_582_912, maxFiles: 8, maxReadingBytes: 2_000_000, parseTimeoutMs: 30_000 } as const;
export const KNOWLEDGE_UPLOAD_EXTENSIONS = ['.txt', '.md', '.markdown', '.json', '.csv', '.yaml', '.yml', '.log', '.pdf', '.docx'] as const;
export interface PreparedKnowledgeUpload { name: string; bytes: Buffer; content: string; category: KnowledgeSourceCategory; hash: string; extraction?: KnowledgeInput['extraction'] }

/** Validate the entire batch before any originals are stored or parsers are started. */
export function prepareKnowledgeUploads(files: unknown): PreparedKnowledgeUpload[] {
  if (!Array.isArray(files) || files.length > KNOWLEDGE_UPLOAD_LIMITS.maxFiles) throw new Error(`一次最多投喂 ${KNOWLEDGE_UPLOAD_LIMITS.maxFiles} 份资料`);
  let total = 0;
  return files.map((value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('资料文件格式无效');
    const file = value as KnowledgeUploadFile;
    if (typeof file.name !== 'string' || !file.name.trim() || file.name.length > 240 || /[\\/\0\r\n]/.test(file.name)) throw new Error('资料文件名无效');
    const extension = extname(file.name).toLowerCase();
    if (!(KNOWLEDGE_UPLOAD_EXTENSIONS as readonly string[]).includes(extension)) throw new Error(`暂不支持此文件格式：${file.name}。支持 PDF、DOCX、UTF-8 文本、Markdown、JSON、CSV、YAML 和日志。`);
    if ((typeof file.content === 'string') === (typeof file.base64 === 'string')) throw new Error('每份资料必须仅提供 content 或 base64');
    if ((extension === '.pdf' || extension === '.docx') && typeof file.base64 !== 'string') throw new Error('PDF 与 DOCX 必须以 base64 提供原始文件');
    let bytes: Buffer;
    if (typeof file.base64 === 'string') {
      if (file.base64.length > Math.ceil(KNOWLEDGE_UPLOAD_LIMITS.maxFileBytes / 3) * 4 || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(file.base64)) throw new Error('资料 base64 编码无效或超过大小上限');
      bytes = Buffer.from(file.base64, 'base64');
    } else bytes = Buffer.from(file.content!, 'utf8');
    if (!bytes.length || bytes.length > KNOWLEDGE_UPLOAD_LIMITS.maxFileBytes) throw new Error(`单份资料必须为 1 至 ${KNOWLEDGE_UPLOAD_LIMITS.maxFileBytes} 字节`);
    total += bytes.length;
    if (total > KNOWLEDGE_UPLOAD_LIMITS.maxUploadBytes) throw new Error('本次投喂资料总大小超过 12 MiB 上限');
    let content = '';
    if (extension !== '.pdf' && extension !== '.docx') {
      try { content = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes); }
      catch { throw new Error(`资料必须是有效的 UTF-8 文本：${file.name}`); }
      if (content.includes('\0')) throw new Error(`资料包含二进制 NUL 字节，请先导出为文本：${file.name}`);
      if (Buffer.byteLength(content) > KNOWLEDGE_UPLOAD_LIMITS.maxReadingBytes) throw new Error('资料阅读文本超过 2 MB 上限，请按章节拆分');
    }
    const category = normalizeKnowledgeCategory(file.category);
    return { name: file.name, bytes, content, category, hash: createHash('sha256').update(bytes).digest('hex') };
  });
}

/** Isolated bounded parsing owns no sessions, tools or project writes. Wait for child exit before accepting a result. */
export async function extractKnowledgeUpload(file: PreparedKnowledgeUpload, signal?: AbortSignal): Promise<PreparedKnowledgeUpload> {
  signal?.throwIfAborted();
  const extension = extname(file.name).toLowerCase();
  if (extension !== '.pdf' && extension !== '.docx') return file;
  if (extension === '.pdf' && !file.bytes.subarray(0, 1024).includes(Buffer.from('%PDF-'))) throw new Error('PDF 文件头无效');
  const format = extension === '.pdf' ? 'pdf' : 'docx';
  const parser = format === 'pdf' ? 'pdf-parse@2.4.5' : 'mammoth@1.13.0';
  const result = await parseDocument(format, file.bytes, KNOWLEDGE_UPLOAD_LIMITS, signal);
  return { ...file, content: result.text, extraction: { format, parser, warnings: result.warnings, ...(result.pageCount === undefined ? {} : { pageCount: result.pageCount }) } };
}
