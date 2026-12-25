interface ConversationAgentActivity {
    status?: string;
    inbox?: {
        nextTurn?: readonly unknown[];
        nextStep?: readonly unknown[];
    };
}
/** rc.3 approval.setPolicy injects a non-waking next-step notice, not a task.
 * Keep every input blocking when a retained Agent may need disposal/handoff.
 * Unknown producers and next-turn input always remain pending work.
 */
export declare function isConversationAgentBusy(agent: ConversationAgentActivity | undefined, allowQueuedPermissionNotice?: boolean): boolean;
export {};
