/** Ordinary Chat workspaces support explicit employees, not project workflows.
 * Use the public workspace path so renaming its display title cannot change routing.
 */
export declare function conversationWorkflowsEnabled(workspace: {
    path: string;
}): boolean;
