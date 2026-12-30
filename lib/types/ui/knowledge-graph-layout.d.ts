export interface GraphPosition {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface GraphTransform {
    x: number;
    y: number;
    scale: number;
}
interface ConceptNode {
    id: string;
    name: string;
}
interface RelationEdge {
    sourceId: string;
    targetId: string;
}
/** Stable force layout: reordering identical input does not reposition the graph. */
export declare function layoutConceptGraph(concepts: ConceptNode[], relations: RelationEdge[]): Map<string, GraphPosition>;
export declare function fitGraph(positions: Map<string, GraphPosition>, width: number, height: number): GraphTransform;
export declare function relationGeometry(from: GraphPosition, to: GraphPosition, index?: number, total?: number): {
    path: string;
    labelX: number;
    labelY: number;
};
export {};
