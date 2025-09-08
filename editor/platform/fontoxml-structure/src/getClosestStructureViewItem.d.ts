import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
/**
 * @remarks
 * Return information about the Outline item that is the closest ancestor of
 * the given node.
 *
 * @fontosdk importable
 *
 * @param nodeId          -
 * @param hierarchyNodeId - Can be used to disambiguate cases where documents occur multiple times.
 *
 * @returns The hierarchy node ID and node ID of the closest item.
 */
export default function getClosestStructureViewItem(nodeId: NodeId, hierarchyNodeId?: HierarchyNodeId): {
    /**
     * @fontosdk
     */
    contextNodeId: NodeId;
    /**
     * @fontosdk
     */
    hierarchyNodeId: HierarchyNodeId;
} | null;
