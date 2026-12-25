import type { WorkforceRun } from './types.js';

type ConversationRun = Pick<WorkforceRun, 'sessionId' | 'status' | 'parentRunId' | 'conversationWorkflow' | 'conversationEmployee' | 'workflow' | 'workTaskId'>;

/** These old root deliveries carry no workflow or workbench execution identity. */
export function isLegacyStandaloneRun(run: Pick<ConversationRun, 'parentRunId' | 'conversationWorkflow' | 'conversationEmployee' | 'workflow' | 'workTaskId'>): boolean {
  return !run.parentRunId && !run.conversationWorkflow && !run.conversationEmployee && !run.workflow && !run.workTaskId;
}

/** Only send unique IDs to the renderer on startup. The runs themselves stay in the Host. */
export function handoffSessionIds(runs: readonly ConversationRun[]): string[] {
  const ids = new Set<string>();
  for (const run of runs) if (run.sessionId && isLegacyStandaloneRun(run)) ids.add(run.sessionId);
  return Array.from(ids);
}
