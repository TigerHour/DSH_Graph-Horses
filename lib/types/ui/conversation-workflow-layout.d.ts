export interface ConversationWorkflowLayoutStep {
    id: string;
    name?: string;
    onRejectStepId?: string;
}
export interface ConversationWorkflowLayoutInput {
    steps: readonly ConversationWorkflowLayoutStep[];
    visibleIds: readonly string[];
    width: number;
    beforeWidth?: number;
    afterWidth?: number;
    /** Legacy caller field; no longer changes the native row or the node anchor. */
    belowSpace?: number;
    /** Plugin-only visual translation to the native tab text baseline. */
    offsetY?: number;
    /** Measured free space above the fixed slot, bounded by the native header. */
    aboveSpace?: number;
    /** Without native tabs, keep a compact circle-only contribution inside the existing row. */
    showLabels?: boolean;
}
export interface ConversationWorkflowLayoutNode {
    id: string;
    /** Position in the complete, frozen workflow definition. */
    index: number;
    left: number;
    width: number;
    x: number;
    y: number;
}
export interface ConversationWorkflowLayoutEdge {
    id: string;
    kind: 'sequence' | 'continuation' | 'reject';
    sourceId: string;
    targetId: string;
    sourceIndex: number;
    targetIndex: number;
    lane?: number;
    path: string;
}
/** Display only cross-step returns; self retry remains an execution rule. */
export interface ConversationWorkflowLayoutReturn {
    sourceId: string;
    targetId: string;
    sourceIndex: number;
    targetIndex: number;
    sourceName: string;
    targetName: string;
    visible: boolean;
    drawn: boolean;
}
export interface ConversationWorkflowLayout {
    width: number;
    height: number;
    drawingHeight: number;
    drawingTop: number;
    contentHeight: number;
    reserveTop: number;
    /** Content translation inside the native header; never changes the row's layout height. */
    offsetY: number;
    nodeY: number;
    nodeWidth: number;
    nodes: ConversationWorkflowLayoutNode[];
    edges: ConversationWorkflowLayoutEdge[];
    returns: ConversationWorkflowLayoutReturn[];
    /** Visible returns that could not fit the three available lanes. */
    overflowReturnCount: number;
}
/** Keep the active step at the middle slot after the leading steps, clamped at both ends. */
export declare function selectConversationWorkflowWindow(total: number, width: number, currentIndex: number): {
    start: number;
    count: number;
    beforeWidth: number;
    afterWidth: number;
};
/** Only geometry is derived here. It neither changes progress nor invents a transition. */
export declare function layoutConversationWorkflow(input: ConversationWorkflowLayoutInput): ConversationWorkflowLayout;
