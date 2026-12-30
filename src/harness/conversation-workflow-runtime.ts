import type { Context } from '@deepseek-ai/cordis';
import type { Agent, ModelSelection } from '@deepseek-ai/dsh-agent';
import { boundContextSummary, createUserMessage, type StreamChunk, type UserMessage } from '@deepseek-ai/dsh-llm';
import { SessionLogOffset, type SessionEvent } from '@deepseek-ai/dsh-session';
import type {} from '@deepseek-ai/dsh-session-query';
import type {} from '@deepseek-ai/dsh-tool-skill';
import type { PromptAssembly, PromptPresentation } from '@deepseek-ai/dsh-system-prompt';
import type { ToolDefinition, ToolDispatchExecution, ToolExecution, ToolExecutionResult } from '@deepseek-ai/dsh-tools';
import { hasTemporaryEmployeeMentionMarker, stripTemporaryEmployeeMentionMarker } from '../domain/conversation-employee.js';
import { pendingWorkflowTask, retainedWorkflowRole, retireWorkflowContexts, workflowContextDefinition, WORKFLOW_ROLE_CONTEXT, type WorkflowContextDefinition } from './native-workflow-context.js';

/** Business ownership for one turn of an existing native conversation. */
export interface NativeWorkflowLease {
  id: string;
  prompt: string;
  /** Stable identity/config scope. No request, run id, timestamp or transient status. */
  contextKey?: string;
  /** Variable step/C knowledge, appended separately from the stable role definition. */
  taskContext?: string;
  model: ModelSelection;
  /** An explicit task-budget reservation; undefined preserves the native output setting. */
  maxTokens?: number;
  tools?: readonly ToolDefinition[];
  /** Explicit consultation: no new tool schemas/catalog, and no tool execution. */
  toolPolicy?: 'consult';
  beforeStep?: (step: NativeConversationStep) => Promise<void>;
  guard?: (execution: ToolExecution) => string | undefined;
  afterTool?: (execution: ToolDispatchExecution, result: ToolExecutionResult) => Promise<void>;
  finish?: (events: readonly SessionEvent[]) => Promise<void>;
  dispose?: () => void | Promise<void>;
  /** Read-only progress observation; the native stream is never intercepted or rewritten. */
  onStreamChunk?: (chunk: StreamChunk) => void;
}

export interface NativeConversationStep {
  agent: Agent;
  messages: UserMessage[];
  turn: number;
  step: number;
  signal: AbortSignal;
  assembly?: PromptAssembly;
}

export interface ConversationWorkflowRuntimeDependencies {
  /** Undefined means the native conversation continues without an employee owner. */
  prepare(agent: Agent, turnKey: string, requestText: string, signal?: AbortSignal, context?: { userMessages: readonly UserMessage[]; modelSelection?: Readonly<ModelSelection> }): Promise<NativeWorkflowLease | undefined>;
  /** Read synchronously before native step preparation captures its route. */
  selectModel?: (agent: Agent, turnKey: string, requestText: string) => { model: ModelSelection; toolNames?: readonly string[]; toolPolicy?: 'consult' } | undefined;
  /** Stable public contracts; their conditional registrations delegate only to the active lease. */
  tools?: readonly ToolDefinition[];
  /** Generated delivery records retain their own runtime and must never be adopted. */
  isDeliverySession(sessionId: string): boolean;
  /** Synchronous read-only classification allows unload to cancel real pending owners promptly. */
  ownsPendingTurn?: (agent: Agent, requestText?: string) => boolean;
  /** Read-only recognition of an explicit pending temporary target, excluding resident defaults. */
  isTemporaryEmployeeRequest?: (agent: Agent, requestText: string) => boolean;
  /** Public full-event observation seam; production uses the injected Session controller. */
  readEvents?: (agent: Agent, signal?: AbortSignal) => Promise<readonly SessionEvent[]>;
  onError?: (error: unknown) => void;
}

interface TurnState {
  agent: Agent;
  turn: number;
  startSeq: number;
  key: string;
  incoming: UserMessage[];
  prepared: boolean;
  preparing?: Promise<void>;
  lease?: NativeWorkflowLease;
  toolDisposers: Array<() => void>;
  offeredTools: Set<string>;
  reassembling: boolean;
  ended: boolean;
  settling?: Promise<void>;
  assembly?: PromptAssembly;
  ownsPending?: boolean;
  pendingOwnerChange?: boolean;
  roleDefinition?: WorkflowContextDefinition;
  taskDefinition?: WorkflowContextDefinition;
  selection?: Readonly<ModelSelection>;
  nativeSelection?: Readonly<ModelSelection>;
  toolPolicy?: 'consult';
  selectionError?: unknown;
  selected: boolean;
}

interface AgentState { current?: TurnState; settlement: Promise<void> }

function userText(messages: readonly UserMessage[]): string {
  return messages.filter(message => message.source.kind === 'user')
    .flatMap(message => message.content.flatMap(block => block.type === 'text' ? [block.text] : []))
    .join('\n\n');
}

function modelNotice(agent: Agent, model: ModelSelection): UserMessage | undefined {
  const previous = agent.session.requestHeader()?.config;
  if (!previous || (previous.provider === model.provider && previous.model === model.model)) return undefined;
  const from = previous.provider === model.provider ? previous.model : `${previous.provider}/${previous.model}`;
  const to = previous.provider === model.provider ? model.model : `${model.provider}/${model.model}`;
  return createUserMessage({
    content: [{ type: 'text', text: `[model changed: assistant turns above this point were generated by ${from}; the session continues with ${to}]` }],
    source: { kind: 'model-selection', form: 'notice', summary: boundContextSummary(`${from} → ${to}`) },
  });
}

/**
 * Official Agent/prompt/tool waterfalls adapt the current conversation in place.
 * No prompt is resubmitted, no Session is created, and native presets, attachments,
 * history, sandbox and approval policies stay owned by Harness.
 *
 * The native loop captures its model after claiming input, then resolves
 * the scoped tool registry before prompt assembly. Select the route and offer
 * the tool contracts synchronously at that claim. Their handlers require the prepared lease.
 * A guarded public reassembly reads each step's authoritative executor schemas
 * for budgeting without changing the executor-owned tool declarations.
 */
export function registerConversationWorkflowRuntime(ctx: Context, deps: ConversationWorkflowRuntimeDependencies): () => Promise<void> {
  // Cordis may dispose sibling service providers concurrently with this
  // adapter. Keep the public handles needed to finish owned cleanup.
  const agentRegistry = ctx.agents;
  const sessionQuery = ctx.get('sessionQuery');
  const agents = new Map<string, AgentState>();
  const hooks: Array<() => void> = [];
  const observed = new Map<string, { events: Map<number, SessionEvent>; primed: boolean; priming?: Promise<void> }>();
  let closed = false;
  let closing: Promise<void> | undefined;
  let selectingModel = false;
  const contracts = new Map(deps.tools?.map(tool => [tool.name, tool]));
  const sameModel = (left: Readonly<ModelSelection> | undefined, right: Readonly<ModelSelection> | undefined) =>
    left?.provider === right?.provider && left?.model === right?.model && left?.reasoningEffort === right?.reasoningEffort;
  const select = (agent: Agent, selection: Readonly<ModelSelection>) => {
    selectingModel = true;
    try { agent.model.select(selection); } finally { selectingModel = false; }
  };

  const report = (error: unknown) => {
    try { if (deps.onError) deps.onError(error); else ctx.logger.error(error); }
    catch { /* A reporting failure must not strand lease cleanup. */ }
  };
  const observation = (sessionId: string) => {
    let value = observed.get(sessionId);
    if (!value) { value = { events: new Map(), primed: false }; observed.set(sessionId, value); }
    return value;
  };
  const primeEvents = async (agent: Agent, signal?: AbortSignal, refresh = false): Promise<void> => {
    const value = observation(agent.id);
    if (value.priming) await value.priming;
    if (value.primed && !refresh) return;
    const read = deps.readEvents ?? (async (target: Agent, abort?: AbortSignal) => {
      if (!sessionQuery) return target.session.readEvents();
      const cut = await sessionQuery.observeSession(target.id, { signal: abort, projectionMode: 'none' });
      // The live read-only view advances after observeSession returns. Pin its
      // upper bound to the cursor and merge concurrent appends from the feed.
      try { return await cut.data.readEvents(undefined, SessionLogOffset(cut.cursor + 1)); }
      finally { cut[Symbol.dispose](); }
    });
    value.priming = (async () => {
      const baseline = await read(agent, signal);
      // Event subscriptions are installed before the query; do not overwrite
      // newer observations that arrived while this immutable cut was awaited.
      for (const event of baseline) if (!value.events.has(event.seq)) value.events.set(event.seq, event);
      value.primed = true;
    })();
    try { await value.priming; } finally { value.priming = undefined; }
  };
  const retire = (agent: Agent, role?: WorkflowContextDefinition, task?: WorkflowContextDefinition) => retireWorkflowContexts(agent.session, [...observation(agent.id).events.values()], role, task);
  const agentState = (agent: Agent): AgentState => {
    let state = agents.get(agent.id);
    if (!state) { state = { settlement: Promise.resolve() }; agents.set(agent.id, state); }
    return state;
  };
  const releaseTools = (turn: TurnState) => {
    for (const dispose of turn.toolDisposers.splice(0).reverse()) {
      try { dispose(); } catch (error) { report(error); }
    }
  };
  const settle = (turn: TurnState, endSeqExclusive = turn.agent.session.seq): Promise<void> => {
    if (turn.settling) return turn.settling;
    turn.ended = true;
    releaseTools(turn);
    const owner = agentState(turn.agent);
    const previous = owner.settlement;
    // Freeze the boundary now, before an earlier lease finishes or the
    // native loop starts a queued turn. Only a finish callback needs events.
    turn.settling = previous.then(async () => {
      // Teardown may start while prepare is still observing cancellation.
      await turn.preparing?.catch(() => undefined);
      const lease = turn.lease;
      try {
        if (turn.selection && turn.nativeSelection && owner.current === turn) select(turn.agent, turn.nativeSelection);
        if (lease?.finish) {
          const events = await turn.agent.session.readEvents(SessionLogOffset(turn.startSeq), endSeqExclusive);
          await lease.finish(events);
        }
      } finally {
        try { await lease?.dispose?.(); }
        finally { turn.lease = undefined; turn.assembly = undefined; turn.incoming = []; }
      }
    }).catch(report);
    owner.settlement = turn.settling;
    return turn.settling;
  };
  const turnFor = (agent: Agent): TurnState | undefined => {
    if (closed || deps.isDeliverySession(agent.id)) return undefined;
    const { openTurnStartSeq: startSeq, lastTurn } = agentRegistry.turnBoundaryOf(agent.session);
    if (startSeq === null) return undefined;
    const owner = agentState(agent);
    if (owner.current?.startSeq === startSeq) return owner.current.ended ? undefined : owner.current;
    if (owner.current && !owner.current.ended) void settle(owner.current);
    const previousNativeSelection = owner.current?.lease ? owner.current.nativeSelection : undefined;
    const turn: TurnState = {
      nativeSelection: previousNativeSelection,
      agent, turn: lastTurn, startSeq, key: `${agent.id}:${startSeq}`,
      incoming: [], prepared: false, toolDisposers: [], offeredTools: new Set(), reassembling: false, ended: false, selected: false,
    };
    owner.current = turn;
    return turn;
  };
  const active = (agent: Agent | undefined): TurnState | undefined => {
    const turn = agent && agents.get(agent.id)?.current;
    return turn && !turn.ended ? turn : undefined;
  };
  const prepare = (turn: TurnState, signal?: AbortSignal): Promise<void> => {
    if (turn.preparing) return turn.preparing;
    turn.preparing = (async () => {
      // Inbox claims precede assembly. A resumed turn may only have logged
      // input, in which case read the current turn once, never the whole log.
      const messages = turn.incoming.length ? turn.incoming : (await turn.agent.session.readEvents(SessionLogOffset(turn.startSeq)))
        .filter(event => event.type === 'user/message').map(event => event.data);
      const request = userText(messages);
      turn.ownsPending = messages.some(message => message.source.kind === 'user' && deps.isTemporaryEmployeeRequest?.(turn.agent, userText([message])))
        || deps.ownsPendingTurn?.(turn.agent, request);
      await agentState(turn.agent).settlement;
      if (turn.selectionError) throw turn.selectionError;
      signal?.throwIfAborted();
      await primeEvents(turn.agent, signal);
      signal?.throwIfAborted();
      if (turn.ended || (closed && turn.ownsPending === true)) throw new Error('工作流对话服务已关闭');
      if (closed && turn.ownsPending === false) {
        retire(turn.agent);
        turn.prepared = true; return;
      }
      turn.lease = await deps.prepare(turn.agent, turn.key, request, signal, { userMessages: messages.filter(message => message.source.kind === 'user'), modelSelection: turn.selection });
      // None is still the native sender even if uninstall raced an async
      // project lookup. It must reach the original sink without cancellation.
      if (!turn.lease && closed) {
        retire(turn.agent);
        turn.prepared = true; return;
      }
      signal?.throwIfAborted();
      if (closed || turn.ended) throw new Error('工作流对话服务已关闭');
      const lease = turn.lease;
      // PTC keeps its run_code transport even when no employee tools were
      // offered. An empty tool set cannot prove that consultation still holds.
      if (turn.selection && !lease) throw new Error('本轮负责人在准备期间发生变化，请重新发送');
      if (lease && turn.toolPolicy !== lease.toolPolicy) throw new Error('本轮工具使用模式在准备期间发生变化，请重新发送');
      if (lease && !turn.selection) throw new Error('岗位模型尚未在原生步骤准备前选定，请重新发送');
      if (lease && turn.selection && !sameModel(lease.model, turn.selection)) throw new Error('岗位模型在本轮准备期间发生变化，请重新发送');
      turn.roleDefinition = lease && workflowContextDefinition(lease.prompt, lease.contextKey);
      turn.taskDefinition = lease?.taskContext ? workflowContextDefinition(lease.taskContext, turn.roleDefinition?.version) : undefined;
      retire(turn.agent, turn.roleDefinition, turn.taskDefinition);
      const authorized = new Set(lease?.tools?.map(tool => tool.name));
      if (authorized.size !== turn.offeredTools.size || [...authorized].some(name => !turn.offeredTools.has(name))) {
        throw new Error('工作流工具与本轮已选工具不一致，请重新发送');
      }
      turn.prepared = true;
    })();
    return turn.preparing;
  };
  const present = (presentation: PromptPresentation, turn: TurnState): PromptPresentation => turn.lease ? {
    ...presentation, variables: { ...presentation.variables, provider: turn.lease.model.provider, model: turn.lease.model.model },
  } : presentation;
  // DSH captures the registry synchronously after the inbox claim. Register only
  // this turn's selected tools, then verify the prepared lease before any request.
  const offerTools = (turn: TurnState, names: readonly string[]) => {
    const { agent } = turn;
    for (const name of names) {
      const contract = contracts.get(name);
      if (!contract) throw new Error(`工作流工具尚未声明：${name}`);
      turn.offeredTools.add(name);
      // In Agent Mode get() sees run_code only. Check its scoped bindings too,
      // so a workflow can never shadow another plugin's registered tool.
      const existing = agent.ctx.tools.getRegistration(name, agent) ?? agent.ctx.tools.get(name, agent);
      if (name === 'skill' && (existing || agent.ctx.tools.get('run_code', agent))) continue;
      if (existing) throw new Error(`工作流工具与现有工具重名：${name}`);
      turn.toolDisposers.push(agent.ctx.tools.register({ ...contract, execute: (args, execution) => {
        const actual = turn.lease?.tools?.find(tool => tool.name === name);
        if (closed || !turn.prepared || turn.ended || execution.agent !== agent || !actual) {
          throw new Error('该步骤的工具授权已结束');
        }
        return actual.execute(args, execution);
      } }));
    }
  };

  hooks.push(ctx.systemPrompt.context({ name: WORKFLOW_ROLE_CONTEXT, order: 650, required: true, interpolate: false,
    text: context => context.agent ? retainedWorkflowRole(context.agent.session, active(context.agent)?.roleDefinition) : '',
  }));
  hooks.push(ctx.on('agent/inbox/claimed', ({ agent, message, turn: number }) => {
    const turn = turnFor(agent);
    if (turn && turn.turn === number) {
      if (!turn.prepared) {
        turn.incoming.push(message);
        if (!turn.selected && message.source.kind === 'user') {
          turn.selected = true;
          try {
            const selected = deps.selectModel?.(agent, turn.key, userText([message]));
            if (selected) {
              turn.nativeSelection ??= agent.model.current();
              turn.selection = selected.model; turn.toolPolicy = selected.toolPolicy;
              select(agent, selected.model);
              if (selected.toolPolicy === 'consult') turn.toolDisposers.push(agent.ctx.tools.restrict({ allow: [] }));
              else offerTools(turn, selected.toolNames ?? []);
            } else if (turn.nativeSelection) select(agent, turn.nativeSelection);
          } catch (error) { turn.selectionError = error; }
        }
      }
      else if (message.source.kind === 'user') {
        const text = userText([message]);
        if (hasTemporaryEmployeeMentionMarker(text) || deps.isTemporaryEmployeeRequest?.(agent, text)) turn.pendingOwnerChange = true;
      }
    }
  }));
  hooks.push(ctx.on('system-prompt/assemble', async (_presentation, context, next) => {
    if (!context.agent) return next();
    const turn = turnFor(context.agent);
    if (!turn) return next();
    if (turn.reassembling) return present(await next(), turn);
    await prepare(turn, context.signal);
    if (turn.lease) {
      turn.reassembling = true;
      try {
        // The official executor owns tools. Read the authoritative completed
        // assembly with the same step-owned admission; transform only text.
        const assembly = await ctx.systemPrompt.assemble(context);
        turn.assembly = assembly;
        return present({ sections: assembly.sections, contexts: assembly.contexts, variables: assembly.variables }, turn);
      } finally { turn.reassembling = false; }
    }
    return present(await next(), turn);
  }, { prepend: true }));
  hooks.push(ctx.on('agent/pre-step', async (payload, next) => {
    const turn = active(payload.agent);
    if (turn?.pendingOwnerChange) throw new Error('当前轮次负责人已确定，请等待本轮结束后重新 @ 员工');
    if (!turn?.lease) return next();
    const task = pendingWorkflowTask(payload.agent.session, turn.roleDefinition, turn.taskDefinition);
    await turn.lease.beforeStep?.({ ...payload, messages: task ? [...payload.messages, task] : payload.messages, assembly: turn.assembly });
    payload.signal.throwIfAborted();
    const decision = await next();
    if (decision.kind === 'reject') return decision;
    // The native selector still owns its setting, but its automatic notice must
    // describe the actual workflow model rather than an unused selector route.
    const messages = decision.messages.filter(message => message.source.kind !== 'model-selection'
      && !(turn.lease?.toolPolicy === 'consult' && message.source.kind === 'skill-catalog')).map(message => message.source.kind !== 'user' ? message : {
      ...message, content: message.content.map(block => block.type === 'text' ? { ...block, text: stripTemporaryEmployeeMentionMarker(block.text) } : block),
    });
    // Native automatic compaction can remove a retained task snapshot inside
    // next(). Recheck after that maintenance instead of sending a dangling C ref.
    const admittedTask = pendingWorkflowTask(payload.agent.session, turn.roleDefinition, turn.taskDefinition);
    if (admittedTask) messages.push(task ?? admittedTask);
    if (messages.length || (payload.step !== 1 && payload.messages.length === 0)) {
      const notice = modelNotice(payload.agent, turn.lease.model);
      if (notice) messages.push(notice);
    }
    return { ...decision, messages };
  }, { prepend: true }));
  // Existing budget hook is limited to controls; the step's selected route
  // and reasoning effort remain byte-for-byte owned by Agent.model.
  hooks.push(ctx.on('agent/request', async ({ agent }, next) => {
    const native = await next();
    const cap = active(agent)?.lease?.maxTokens;
    return cap === undefined ? native : { ...native, maxTokens: Math.min(native.maxTokens ?? cap, cap) };
  }, { prepend: true }));
  hooks.push(ctx.tools.guard(execution => active(execution.agent)?.lease?.toolPolicy === 'consult' ? '轻咨询不执行工具；请在常驻菜单切换到工具执行' : active(execution.agent)?.lease?.guard?.(execution)));
  hooks.push(ctx.on('tools/execute', async (execution, next) => {
    const lease = active(execution.agent)?.lease;
    const result = await next();
    await lease?.afterTool?.(execution, result);
    return result;
  }));
  hooks.push(ctx.on('session/event', (session, event) => {
    // primeEvents creates the cache before its first read. Unrelated and
    // delivery sessions must not allocate a parallel event log here.
    observed.get(session.id)?.events.set(event.seq, event);
    const turn = agents.get(session.id)?.current;
    if (turn && turn.selection && event.type === 'model/selection' && !selectingModel) {
      turn.nativeSelection = event.data;
      // Session publication is observe-only and forbids reentrant append.
      queueMicrotask(() => { if (!closed && !turn.ended && turn.selection) select(turn.agent, turn.selection); });
    }
    if (turn && event.type === 'turn/end' && event.data.turn === turn.turn) void settle(turn, SessionLogOffset(event.seq + 1));
  }));
  hooks.push(ctx.on('session/disposed', session => { observed.delete(session.id); }));
  hooks.push(ctx.on('agent/assistant-stream', ({ agent, frame }) => {
    if (frame.type !== 'chunk') return;
    try { active(agent)?.lease?.onStreamChunk?.(frame.chunk); }
    catch (error) { report(error); }
  }));
  hooks.push(ctx.on('agent/disposed', ({ agent }) => {
    const owner = agents.get(agent.id);
    if (owner?.current && !owner.current.ended) void settle(owner.current);
    void owner?.settlement.finally(() => { if (agents.get(agent.id) === owner) agents.delete(agent.id); });
  }));

  return () => closing ??= (async () => {
    closed = true;
    const owned = [...agents.values()].flatMap(owner => owner.current && !owner.current.ended
      && (owner.current.selection || owner.current.lease || (!owner.current.prepared && owner.current.preparing)) ? [owner.current] : []);
    // Selecting the route also installs tool contracts before async prepare.
    // Even if cancellation prevents a lease, settle must undo those effects.
    const cancelled = new Set(owned.filter(turn => turn.selection || turn.lease || turn.ownsPending === true));
    for (const turn of cancelled) turn.agent.cancel({ kind: 'user' });
    for (const dispose of hooks.splice(0).reverse()) { try { dispose(); } catch (error) { report(error); } }
    await Promise.all(owned.map(async turn => {
      await turn.preparing?.catch(() => undefined);
      if (!cancelled.has(turn)) {
        if (!turn.lease) return; // A deferred native-only lookup must not cancel its sender.
        turn.agent.cancel({ kind: 'user' });
      }
      await turn.agent.whenIdle().catch(report);
      await settle(turn);
    }));
    await Promise.all([...agents.values()].map(owner => owner.settlement));
    // Restored idle agents can contain an older plugin snapshot without ever
    // having opened a turn under this registration. Inspect the public live
    // registry too; never start/load a persisted session or touch active senders.
    for (const agent of agentRegistry.list()) {
      if (agent.status !== 'idle' || deps.isDeliverySession(agent.id)) continue;
      await primeEvents(agent, undefined, true);
      // Reading may yield to another native sender; never mutate an active or
      // replaced Agent merely because it was idle before that observation.
      if (agentRegistry.get(agent.id) === agent && agent.status === 'idle' && !deps.isDeliverySession(agent.id)) retire(agent);
    }
    observed.clear();
    agents.clear();
  })();
}
