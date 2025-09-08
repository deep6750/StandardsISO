import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
import DocumentsHierarchyNode from './DocumentsHierarchyNode';
import type { HierarchyNodeId } from './types';
/**
 * @remarks
 * The DocumentsHierarchy represents the relationships between the documents
 * loaded in the DocumentsManager. It is a tree of DocumentsHierarchyNodes, each
 * of which optionally references a document which can be loaded. The
 * DocumentsHierarchy itself is the root of the tree and can not reference a
 * document.
 *
 * @fontosdk
 */
declare class DocumentsHierarchy extends DocumentsHierarchyNode {
    private constructor();
    /**
     * @remarks
     * Notifier that signals hierarchy changes.
     *
     * For backwards compatibility, this also signals changes to the loading
     * state of documents referenced in the hierarchy.
     *
     * @fontosdk
     */
    readonly hierarchyChangedNotifier: Notifier;
    /**
     * @remarks
     * Traverses the documents hierarchy in depth-first order looking for a
     * hierarchy node for which the given callback returns true.
     *
     * @fontosdk
     *
     * @param isMatchingHierarchyNode - Callback invoked for each node in the
     *                                  hierarchy until true is returned to
     *                                  indicate a match
     * @param isBackwards             - Whether to traverse the hierarchy in
     *                                  reverse order
     *
     * @returns The first node for which the callback returned true
     */
    find(isMatchingHierarchyNode: (documentsHierarchyNode: DocumentsHierarchyNode) => boolean, isBackwards?: boolean): DocumentsHierarchyNode | null;
    /**
     * @remarks
     * Find all hierarchy nodes (in hierarchy order) for which the given
     * callback returns true.
     *
     * @fontosdk
     *
     * @param isMatchingHierarchyNode - Callback that should return true for
     *                                  hierarchy nodes to return.
     */
    findAll(isMatchingHierarchyNode: (documentsHierarchyNode: DocumentsHierarchyNode) => boolean): DocumentsHierarchyNode[];
    /**
     * @remarks
     * Find all hierarchy nodes, in hierarchy order.
     *
     * @fontosdk
     */
    findAllVisibleHierarchyNodes(): DocumentsHierarchyNode[];
    /**
     * @remarks
     * Find the first hierarchy node.
     *
     * @fontosdk
     */
    getFirstVisibleHierarchyNode(): DocumentsHierarchyNode | null;
    /**
     * @remarks
     * Find the last hierarchy node.
     *
     * @fontosdk
     */
    getLastVisibleHierarchyNode(): DocumentsHierarchyNode | null;
    /**
     * @remarks
     * Find the hierarchy node following (or preceding) the given hierarchy node
     * in hierarchy order.
     *
     * @fontosdk
     *
     * @param currentHierarchyNode -
     * @param isBackwards          -
     */
    findNextVisibleHierarchyNode(currentHierarchyNode: DocumentsHierarchyNode, isBackwards?: boolean): DocumentsHierarchyNode | null;
    /**
     * @remarks
     * Get the current DocumentsHierarchyNode with the given ID, or null if
     * there is no node with that ID in any hierarchy.
     *
     * Do not assume that the node that is returned is always part of the
     * primary {@link documentsHierarchy} - in some situations, including in
     * Document History, it may be part of a separate hierarchy.
     *
     * @fontosdk
     */
    get(hierarchyNodeId: HierarchyNodeId): DocumentsHierarchyNode | null;
    /**
     * @remarks
     * Get all hierarchy nodes (in hierarchy order) targeting same node with the
     * context hierarchy node. The return always includes the context hierarchy
     * node.
     *
     * @fontosdk
     *
     * @param hierarchyNode -
     */
    findAllWithSameTarget(hierarchyNode: DocumentsHierarchyNode): DocumentsHierarchyNode[];
}
/**
 * @fontosdk importable
 */
declare const documentsHierarchy: DocumentsHierarchy;
export default documentsHierarchy;
export { DocumentsHierarchy };
