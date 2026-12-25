import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import test from 'node:test';
import { collectDocument, parseDocument } from '../src/knowledge/document-process.js';
import { KNOWLEDGE_UPLOAD_LIMITS as limits } from '../src/knowledge/ingestion.js';
import { textDocx, textPdf } from './fixtures/knowledge-documents.js';

function child(source: string) {
  return spawn(process.execPath, ['-e', source], { windowsHide: true, stdio: ['pipe', 'ignore', 'ignore', 'ipc'] });
}

test('a parser that returns text before an abnormal exit cannot publish its result', async () => {
  const worker = child("process.stdin.resume(); process.send({ text: 'uncommitted', warnings: [] }, () => process.exit(7))");
  await assert.rejects(collectDocument(worker, 'docx', Buffer.from('a'), limits), /提前结束.*7/);
  assert.equal(worker.exitCode, 7);
  const next = await parseDocument('docx', textDocx('Recovered'), limits);
  assert.match(next.text, /Recovered/);
});

test('timeout and cancellation wait for the parser process to exit and clear its channel', async () => {
  for (const cancel of [true, false]) {
    const controller = new AbortController();
    const worker = child('process.stdin.resume(); setInterval(() => {}, 1000)');
    const pending = collectDocument(worker, 'pdf', Buffer.from('a'), { ...limits, parseTimeoutMs: cancel ? 30000 : 80 }, controller.signal);
    if (cancel) controller.abort(new Error('Library closed'));
    await assert.rejects(pending, cancel ? /Library closed/ : /秒上限/);
    assert.equal(worker.connected, false);
    assert.ok(worker.exitCode !== null || worker.signalCode !== null);
  }
});

test('invalid, oversized or duplicate parser replies never produce a document', async () => {
  for (const send of [
    "process.send({text: 'missing page count', warnings: []})",
    "process.send({text: 'oversized', pageCount: 1, warnings: []})",
    "process.send({text: 'ok', pageCount: 1, warnings: []}); process.send({text: 'x', pageCount: 1, warnings: []})",
  ]) {
    const worker = child(`process.stdin.resume(); ${send}; process.disconnect()`);
    await assert.rejects(collectDocument(worker, 'pdf', Buffer.from('x'), { ...limits, maxReadingBytes: 5 }), /有效的有界正文|重复结果/);
  }
});

test('parallel PDF and DOCX imports keep their own results, even with queued and active cancellation', async () => {
  const controllers = Array.from({ length: 10 }, () => new AbortController());
  const downloads = controllers.map((controller, i) => {
    const text = 'EVIDENCE-' + i;
    return i % 2 === 0 ? parseDocument('pdf', textPdf(text), limits, controller.signal)
      : parseDocument('docx', textDocx(text), limits, controller.signal);
  });
  await new Promise(done => setImmediate(done));
  controllers[0]!.abort(new Error('Stop running'));
  controllers[6]!.abort(new Error('Stop queued'));
  const results = await Promise.allSettled(downloads);
  results.forEach((result, i) => {
    if (i === 0 || i === 6) {
      assert.equal(result.status, 'rejected');
      assert.match(result.reason.message, i === 0 ? /Stop running/ : /Stop queued/);
    } else {
      if (result.status === 'rejected') throw result.reason;
      assert.ok(result.value.text.includes('EVIDENCE-' + i));
    }
  });
});
