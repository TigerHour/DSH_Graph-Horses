import assert from 'node:assert/strict';
import test from 'node:test';
import { Context } from '@deepseek-ai/cordis';
import { handoffSessionIds } from '../src/domain/conversation-session.js';
import { createWorkforceClient, readHandoffSessions, waitForRetry } from '../src/client/api.js';
import { createEmployeeConversationBlocks } from '../src/client/employee-conversation-blocks.js';

type Block = { reason: string };
function fixture(active: () => boolean = () => true) {
  const stores = new Map<string, { value: Block | undefined; listeners: Set<() => void> }>();
  const entry = (id: string) => { let value = stores.get(id); if (!value) { value = { value: undefined, listeners: new Set() }; stores.set(id, value); } return value; };
  const port = {
    set(id: string, value: Block | undefined) { const target = entry(id); target.value = value; for (const listener of [...target.listeners]) listener(); },
    storeFor(id: string) { const target = entry(id); return { getSnapshot: () => target.value, subscribe(listener: () => void) { target.listeners.add(listener); return () => { target.listeners.delete(listener); }; } }; },
  };
  const guard = createEmployeeConversationBlocks(port, () => '员工工作单执行或交接中，请稍候…', active);
  return { guard, port, read: (id: string) => entry(id).value, stores };
}

test('an employee delivery is blocked synchronously before navigation without locking its source Chat', () => {
  const f = fixture();
  f.guard.hold('delivery');
  const navigate = () => { assert.match(f.read('delivery')?.reason ?? '', /交接中/); assert.equal(f.read('source-chat'), undefined); };
  navigate();
  f.guard.observe('delivery', true); assert.ok(f.read('delivery'));
  f.guard.observe('delivery', undefined); assert.ok(f.read('delivery'), 'an unknown or failed handoff cannot unlock the old worker');
  f.guard.observe('delivery', false); assert.equal(f.read('delivery'), undefined);
  f.guard.dispose();
});

test('existing standalone work-order history is seeded without binding unrelated sessions or workflow children', () => {
  const f = fixture();
  const ids = handoffSessionIds([
    { sessionId: 'completed-delivery', status: 'succeeded' },
    { sessionId: 'completed-delivery', status: 'awaiting-review' },
    { sessionId: 'active-delivery', status: 'running' },
    { sessionId: 'child', parentRunId: 'parent', status: 'succeeded' },
    { sessionId: 'workflow', workflow: {} as never, status: 'succeeded' },
    { sessionId: 'task', workTaskId: 'task-id', status: 'failed' },
    { sessionId: 'resident', status: 'running', conversationEmployee: { sessionId: 'resident', mode: 'consult', bindingVersion: 1 } },
  ]);
  assert.deepEqual(ids, ['completed-delivery', 'active-delivery']);
  f.guard.seed(ids);
  assert.ok(f.read('completed-delivery')); assert.ok(f.read('active-delivery'));
  for (const id of ['child', 'workflow', 'task', 'resident', 'ordinary-chat']) assert.equal(f.read(id), undefined);
  f.guard.observe('completed-delivery', false); assert.equal(f.read('completed-delivery'), undefined, 'a historical native session is released once Host reports no employee owner');
  f.guard.dispose();
});

test('employee handoff never overwrites or clears another plugin composer block', () => {
  const f = fixture(), other = { reason: '另一个插件正在操作' };
  f.port.set('delivery', other); f.guard.hold('delivery'); assert.equal(f.read('delivery'), other);
  f.port.set('delivery', undefined); assert.match(f.read('delivery')?.reason ?? '', /交接中/, 'our pending handoff remains blocked when another owner clears its reason');
  f.port.set('delivery', other); f.guard.observe('delivery', false); assert.equal(f.read('delivery'), other);
  f.guard.hold('another-delivery'); f.guard.dispose();
  assert.equal(f.read('another-delivery'), undefined); assert.equal(f.read('delivery'), other);
  f.port.set('delivery', undefined); assert.equal(f.read('delivery'), undefined, 'disposed subscriptions cannot reinstate a block');
  f.guard.hold('ignored'); f.guard.observe('ignored', true); assert.equal(f.read('ignored'), undefined);
});

test('unloading during asynchronous history restore cannot reinstall composer blocks', async () => {
  const f = fixture(); let resolve!: (runs: string[]) => void;
  const snapshot = new Promise<string[]>(done => { resolve = done; });
  const restoring = f.guard.restore(() => snapshot);
  f.guard.dispose(); resolve(['historical-delivery']);
  assert.equal(await restoring, false); assert.equal(f.read('historical-delivery'), undefined);
  const g = fixture(); let reject!: (error: Error) => void;
  const failed = g.guard.restore(() => new Promise((_, fail) => { reject = fail; }));
  g.guard.dispose(); reject(new Error('snapshot request cancelled'));
  assert.equal(await failed, false);
});

test('a disposed Cordis fiber cannot seed history even before its delayed effect cleanup runs', async () => {
  let active = true; const f = fixture(() => active);
  let resolve!: (runs: string[]) => void;
  const pending = f.guard.restore(() => new Promise(done => { resolve = done; }));
  active = false; resolve(['historical-delivery']);
  assert.equal(await pending, false); assert.equal(f.read('historical-delivery'), undefined);
  f.guard.hold('late'); f.guard.observe('late', true); assert.equal(f.read('late'), undefined);
  f.guard.dispose();
});

test('a Cordis restart cancels pending employee navigation without affecting the next activation', async t => {
  const root = new Context();
  t.after(() => root.fiber.dispose());
  let signal!: AbortSignal;
  const fiber = root.use(ctx => { signal = ctx.fiber.signal; });
  await fiber.await();
  const previous = signal;
  t.mock.method(globalThis, 'fetch', (path: string, init: RequestInit) => {
    assert.equal(path, '/digital-workers/api/state');
    assert.equal(init.signal, previous);
    return new Promise((_, reject) => previous.addEventListener('abort', () => reject(previous.reason), { once: true }));
  });
  const pendingRetry = assert.rejects(waitForRetry(10000, previous), { name: 'AbortError' });
  const pendingRead = assert.rejects(createWorkforceClient().snapshot(previous), { name: 'AbortError' });
  await fiber.restart();
  await Promise.all([pendingRetry, pendingRead]);
  assert.equal(previous.aborted, true);
  assert.equal(signal.aborted, false);
  assert.equal(fiber.isDisposed, false);
  await assert.rejects(waitForRetry(10000, previous), { name: 'AbortError' });
});

test('handoff startup retries transient reads, rejects bad or unauthorized responses and cancels pending work', async t => {
  let count = 0, status = 503;
  const response = async (input: string | URL | Request, init?: RequestInit) => {
    assert.equal(input, '/digital-workers/api/handoff-sessions');
    assert.equal(init?.method, 'GET');
    count++;
    if (status === 503 && count === 2) return Response.json(['delivery']);
    if (status === 200) return Response.json([{}]);
    return new Response('not ready', { status });
  };
  t.mock.method(globalThis, 'fetch', response);
  const controller = new AbortController();
  assert.deepEqual(await readHandoffSessions(controller.signal), ['delivery']);
  assert.equal(count, 2);
  status = 403;
  await assert.rejects(readHandoffSessions(controller.signal), /403/);
  assert.equal(count, 3);
  status = 200;
  await assert.rejects(readHandoffSessions(controller.signal), /会话状态无效/);
  assert.equal(count, 4);
  status = 503;
  const pending = readHandoffSessions(controller.signal);
  await new Promise(done => setImmediate(done));
  controller.abort();
  await assert.rejects(pending, { name: 'AbortError' });
  assert.equal(count, 5);
});
