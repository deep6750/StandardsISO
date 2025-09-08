import type DocumentReference from './DocumentReference';
import { DocumentsHierarchy } from './documentsHierarchy';
import type { HierarchyNodeId } from './types';
/**
 * @remarks
 * The DocumentsHierarchyNode represents a subtree of the primary hierarchical
 * relationship between documents.
 *
 * Do not construct documents hierarchy nodes. Instead, obtain them from the
 * {@link DocumentsHierarchy}.
 *
 * @fontosdk importable
 */
declare class DocumentsHierarchyNode {
    private constructor();
    /**
     * @remarks
     * Get the parent of this hierarchy node. The parent of the root hierarchy
     * nodes is the {@link DocumentsHierarchy} itself.
     *
     * @fontosdk
     */
    parent: DocumentsHierarchyNode | null;
    /**
     * @remarks
     * Get the children of this hierarchy node.
     *
     * The children of the {@link DocumentsHierarchy} are considered the root
     * hierarchy nodes.
     *
     * @fontosdk
     */
    readonly children: DocumentsHierarchyNode[];
    /**
     * @remarks
     * Describes the document being referenced at this point in the hierarchy.
     *
     * The {@link DocumentsHierarchy} itself can not reference any document. For
     * any other hierarchy node this value is not null.
     *
     * @fontosdk
     */
    readonly documentReference: DocumentReference | null;
    /**
     * @remarks
     * Get the unique identifier for this hierarchyNode.
     *
     * @fontosdk
     */
    getId(): HierarchyNodeId;
}
export default DocumentsHierarchyNode;
