import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import type DocumentsHierarchyNode from './DocumentsHierarchyNode';
import type { DocumentId } from './types';
/**
 * @remarks
 * A DocumentReference represents a reference to a document that may or may not
 * be loaded. The reference itself may be represented by a source node.
 *
 * @fontosdk importable
 */
declare class DocumentReference {
    private constructor();
    /**
     * @remarks
     * The DocumentId of the document that contains the traversal root node.
     *
     * This is set if that document is loaded, or null otherwise.
     *
     * @fontosdk
     */
    get documentId(): DocumentId | null;
    /**
     * @remarks
     * The {@link NodeId} of the node resulting from applying the
     * `hierarchyContentQuery` to the source node.
     *
     * In most cases where this DocumentReference represents a reference between
     * documents, this is the target of that reference.
     *
     * @fontosdk
     */
    get traversalRootNodeId(): NodeId | null;
    /**
     * @remarks
     * The DocumentId of the document that contains the source node.
     *
     * This is set if that document is loaded, or null otherwise.
     *
     * @fontosdk
     */
    readonly sourceDocumentId: DocumentId | null;
    /**
     * @remarks
     * A node resulting from the `hierarchyChildNodesQuery` applied to the
     * source node of the parent hierarchy node. Each such node results in a new
     * hierarchy node being created which has this property set to the
     * corresponding NodeId.
     *
     * In most cases where this DocumentReference represents a reference between
     * documents, this is the referencing element.
     *
     * @fontosdk
     */
    readonly sourceNodeId: DocumentId | null;
    /**
     * @remarks
     * The remote ID of the document containing the target of this
     * DocumentReference.
     *
     * @fontosdk
     */
    get remoteDocumentId(): RemoteDocumentId | null;
    /**
     * @remarks
     * A DocumentReference can be in an error state in a number of ways:
     *
     * - An error may have been encountered after the document was loaded, in
     *   which case the documentId property is set but the document is no longer
     *   available.
     * - An error may have been encountered during loading, in which case only
     *   the remoteDocumentId property has been set.
     * - The reference itself may be erroneous, in which case this error
     *   property will be set.
     *
     * The {@link getLoadingStateForDocumentReference} function can be used to
     * obtain the error that may have occurred in any of these cases.
     *
     * @fontosdk
     */
    get error(): Error | null;
    /**
     * @remarks
     * Returns whether the target document is currently loaded.
     *
     * @fontosdk
     */
    isLoaded(): boolean;
    /**
     * @remarks
     * Returns the traversal root node, representing the target of the
     * reference.
     *
     * If the reference refers to the root of the document, its Document node is
     * returned. If the target document is not loaded, this returns null.
     *
     * @fontosdk
     */
    getTraversalRootNode(): FontoNode | null;
    /**
     * @remarks
     * Returns the source node, that is, a node that resulted from the
     * `hierarchyChildNodesQuery` applied to the source node of the parent
     * hierarchy node. This generally represents the reference itself.
     *
     * @fontosdk
     */
    getSourceNode(): FontoNode | null;
}
export default DocumentReference;
