/**
 * @remarks
 * A nodeId is the unique identifier for a node.
 *
 * Note that this ID has no relation with any id attribute and it is not stable
 * across Fonto instances or sessions.
 *
 * The NodeId of a node can be retrieved using the {@link getNodeId} function
 * present in fontoxml-dom-identification.
 *
 * NodeIds can be resolved to a node using either the {@link Blueprint#lookup} and
 * the {@link DocumentsManager#getNodeById} methods.
 *
 * @example
 *
 * documentsManager.getNodeById(nodeId);
 *
 * @example
 *
 * blueprint.lookup(nodeId);
 *
 * @fontosdk importable
 */
export declare type NodeId = string;
