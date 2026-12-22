import { expandAssistantStream, type TokenUsage } from '@deepseek-ai/dsh-llm';
import type { SessionEvent } from '@deepseek-ai/dsh-session';
import type { RunUsage, WorkforceRun } from '../domain/types.js';

/** Fold authoritative completed session events; never infer success from model prose. */
export function foldRunEvents(events: readonly SessionEvent[]): { output: string; usage: RunUsage; outcome?: string; error?: string } {
  const messages: string[] = [];
  const usage: RunUsage = { inputTokens: 0, outputTokens: 0, modelCalls: 0, reportedCalls: 0 };
  const reportedUsages: TokenUsage[] = [];
  let authoritativeTotal = 0;
  let totalsComplete = true;
  let outcome: string | undefined;
  let error: string | undefined;
  for (const event of events) {
    if (event.type === 'assistant/message' || event.type === 'assistant/attempt') {
      let reported: TokenUsage | undefined;
      if (event.type === 'assistant/message') {
        const text = event.data.message.content.filter(block => block.type === 'text').map(block => block.text).join('\n');
        if (text) messages.push(text);
        reported = event.data.usage;
      } else {
        // Failed/retried attempts are log-only but may still have billable usage.
        const chunk = expandAssistantStream(event.data.stream).findLast(value => value.chunk.type === 'usage')?.chunk;
        if (chunk?.type === 'usage') reported = chunk.usage;
      }
      usage.modelCalls!++;
      if (reported) {
        reportedUsages.push(reported);
        usage.reportedCalls!++;
        usage.inputTokens += reported.inputTokens;
        usage.outputTokens += reported.outputTokens;
        for (const field of ['cacheReadTokens', 'cacheWriteTokens', 'reasoningTokens'] as const) if (reported[field] !== undefined) usage[field] = (usage[field] ?? 0) + reported[field];
        if (reported.totalTokens !== undefined) authoritativeTotal += reported.totalTokens;
        else totalsComplete = false;
      } else totalsComplete = false;
    } else if (event.type === 'turn/end') {
      outcome = event.data.reason.kind;
      if (event.data.reason.kind === 'error') error = event.data.reason.error.message;
    }
  }
  for (const field of ['cacheReadTokens', 'cacheWriteTokens', 'reasoningTokens'] as const) {
    if (reportedUsages.length !== usage.modelCalls || reportedUsages.some(report => report[field] === undefined)) delete usage[field];
  }
  if (usage.modelCalls && totalsComplete) usage.totalTokens = authoritativeTotal;
  return { output: messages.join('\n\n'), usage, outcome, error };
}

export function checkTreeBudget(
  tree: readonly WorkforceRun[], usageForRun: (run: WorkforceRun) => RunUsage | undefined,
  maximum: number, estimatedInput?: number, outputReserve = 0,
): void {
  let used = 0;
  for (const run of tree) {
    const usage = usageForRun(run);
    if (!usage) continue;
    if ((usage.modelCalls ?? 0) > 0 && (usage.reportedCalls !== usage.modelCalls || usage.totalTokens === undefined)) {
      throw new Error('服务商未完整报告模型用量，无法继续核算已配置的任务预算；请检查用量报告或明确关闭额外预算');
    }
    used += usage.totalTokens ?? ((usage.inputTokens ?? 0) + (usage.outputTokens ?? 0) + (usage.cacheReadTokens ?? 0) + (usage.cacheWriteTokens ?? 0));
  }
  if (used >= maximum) throw new Error(`达到已配置的任务累计 token 预算（${used} / ${maximum}，含缓存输入和输出）；此限制独立于 DSH 上下文窗口，请调整插件任务预算后继续`);
  // Explicit budgets count all input (cached too), unlike the native window.
  // The byte upper bound is a conservative admission estimate, not a tokenizer
  // or a monetary guarantee; provider reports remain authoritative afterward.
  if (estimatedInput !== undefined && used + estimatedInput + outputReserve > maximum) {
    throw new Error(`请求前保守输入估算 ${estimatedInput} 加输出预留 ${outputReserve} 已超过剩余任务预算 ${maximum - used}；估算并非 DeepSeek 精确计费，请调整显式预算`);
  }
}
