'use strict';

// One document per process. No host imports, profiles, absolute input paths or model credentials.
const { inflateRawSync } = require('node:zlib');
const { buffer } = require('node:stream/consumers');

/** Reject encrypted, ZIP64 and excessive expansion before the DOCX parser inflates XML. */
function checkDocxArchive(bytes) {
  let end = -1;
  for (let index = bytes.length - 22; index >= Math.max(0, bytes.length - 65_557); index--) {
    if (bytes.readUInt32LE(index) === 0x06054b50 && index + 22 + bytes.readUInt16LE(index + 20) === bytes.length) { end = index; break; }
  }
  if (end < 0) throw new Error('DOCX 不是有效的 ZIP 文档；加密文档暂不支持');
  const count = bytes.readUInt16LE(end + 10);
  const size = bytes.readUInt32LE(end + 12);
  const offset = bytes.readUInt32LE(end + 16);
  if (!count || count > 2048 || offset + size > end || size === 0xffffffff || offset === 0xffffffff || bytes.readUInt16LE(end + 4) !== 0 || bytes.readUInt16LE(end + 6) !== 0) throw new Error('DOCX 归档大小、分卷或条目数不受支持');
  let cursor = offset; let expanded = 0; let document = false;
  for (let index = 0; index < count; index++) {
    if (cursor + 46 > offset + size || bytes.readUInt32LE(cursor) !== 0x02014b50) throw new Error('DOCX 归档索引损坏');
    const flags = bytes.readUInt16LE(cursor + 8);
    const method = bytes.readUInt16LE(cursor + 10);
    const compressed = bytes.readUInt32LE(cursor + 20);
    const uncompressed = bytes.readUInt32LE(cursor + 24);
    const nameLength = bytes.readUInt16LE(cursor + 28);
    const length = 46 + nameLength + bytes.readUInt16LE(cursor + 30) + bytes.readUInt16LE(cursor + 32);
    if (cursor + length > offset + size || (flags & 1) || ![0, 8].includes(method) || uncompressed > 8_000_000) throw new Error('DOCX 含加密、过大或不支持的压缩条目');
    const local = bytes.readUInt32LE(cursor + 42);
    if (local + 30 > offset || bytes.readUInt32LE(local) !== 0x04034b50) throw new Error('DOCX 文件条目损坏');
    const data = local + 30 + bytes.readUInt16LE(local + 26) + bytes.readUInt16LE(local + 28);
    if (data + compressed > offset) throw new Error('DOCX 压缩条目范围无效');
    try {
      const actualLength = method === 0 ? compressed : inflateRawSync(bytes.subarray(data, data + compressed), { maxOutputLength: 8_000_000 }).byteLength;
      if (actualLength !== uncompressed) throw new Error('DOCX 解压大小与索引不一致');
    } catch { throw new Error('DOCX 压缩条目损坏或解压超过上限'); }
    expanded += uncompressed;
    if (expanded > 32_000_000) throw new Error('DOCX 解压文本超过处理上限');
    if (bytes.subarray(cursor + 46, cursor + 46 + nameLength).toString('utf8') === 'word/document.xml') document = true;
    cursor += length;
  }
  if (!document) throw new Error('DOCX 缺少主文档正文');
}

async function extract(bytes, format, maxReadingBytes) {
  if (format === 'pdf') {
    const { PDFParse } = require('pdf-parse');
    const parser = new PDFParse({ data: new Uint8Array(bytes), verbosity: 0, isEvalSupported: false });
    try {
      const info = await parser.getInfo();
      if (info.total > 300) throw new Error('PDF 超过 300 页处理上限，请按章节拆分');
      const result = await parser.getText();
      const pages = result.pages || [];
      if (!pages.some(page => page.text && page.text.trim())) throw new Error('PDF 没有可提取文字；扫描件需要先 OCR，本插件不会伪造识别结果');
      const text = pages.map(page => '[PDF page ' + page.num + ']\n' + page.text).join('\n\n');
      if (Buffer.byteLength(text) > maxReadingBytes) throw new Error('PDF 阅读文本超过 2 MB 上限，请按章节拆分');
      return { text, pageCount: info.total, warnings: [] };
    } finally { await parser.destroy(); }
  } else {
    checkDocxArchive(bytes);
    const mammoth = require('mammoth');
    const result = await mammoth.extractRawText({ buffer: bytes });
    if (!result.value.trim()) throw new Error('DOCX 没有可提取正文；图片文字需要先 OCR');
    if (Buffer.byteLength(result.value) > maxReadingBytes) throw new Error('DOCX 阅读文本超过 2 MB 上限，请按章节拆分');
    return { text: result.value, warnings: result.messages.map(message => message.type + ': ' + String(message.message).slice(0, 400)).slice(0, 20) };
  }
}

async function main() {
  if (!process.send) throw new Error('Missing parser channel');
  const [format, limit] = process.argv.slice(2);
  if (!['pdf', 'docx'].includes(format) || !Number.isSafeInteger(Number(limit)) || Number(limit) <= 0) throw new Error('Invalid parser options');
  const bytes = await buffer(process.stdin);
  return extract(bytes, format, Number(limit));
}

// Exit when the parent disappears, including while an input stream is incomplete.
const disconnected = () => process.exit(1);
process.once('disconnect', disconnected);
function reply(result) {
  if (!process.connected) return;
  process.send(result, error => {
    process.removeListener('disconnect', disconnected);
    if (error) process.exitCode = 1;
    if (process.connected) process.disconnect();
  });
}
main().then(reply, error => reply({ error: String(error?.message || error).slice(0, 1024) }));
