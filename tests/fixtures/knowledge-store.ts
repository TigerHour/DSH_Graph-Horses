import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { WorkforceStore } from '../../src/domain/store.js';

/** For tests that build their own teams. Bundled startup and replay run in software-knowledge.test.ts. */
export async function createIsolatedKnowledgeStore(prefix: string) {
  const root = await mkdtemp(join(tmpdir(), prefix));
  const store = await WorkforceStore.open(join(root, 'state.json'));
  await store.transaction(state => {
    state.teams = [];
    state.workflowTemplates = [];
    state.templates = [];
  });
  return { root, store };
}
