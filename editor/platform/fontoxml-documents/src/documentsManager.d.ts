import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { FontoDocumentNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
import type { DocumentId, DocumentMetadata } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link documentsManager} instance directly.
 *
 * The documents manager manages the set of loaded documents.
 *
 * @fontosdk
 */
declare class DocumentsManager {
    private constructor();
    /**
     * @remarks
     * Notifier that can be used to be notified the set of loaded documents has
     * changed.
     *
     * @fontosdk
     */
    documentsCollectionChangedNotifier: Notifier;
    /**
     * @remarks
     * Registers callback to be invoked whenever the set of documents with the
     * specified aspects changes. Usually, requiredAspects is set to either
     * `{ 'cap/operable': true }` to obtain all documents loaded in the content view,
     * or to `{ 'cap/editable': true }` for documents that are editable.
     *
     * Returns a function which can be called to remove the callback.
     *
     * Use the {@link DocumentsManager#documentsCollectionChangedNotifier} directly if
     * you don't need to filter on aspects.
     *
     * @fontosdk
     *
     * @param requiredAspects -
     * @param callback        -
     *
     * @returns call this to remove the callback
     */
    addDocumentsCollectionChangedCallback(requiredAspects: {
        /**
         * @fontosdk
         */
        [key: string]: boolean;
    }, callback: () => void): () => void;
    /**
     * @remarks
     * Registers callback to be invoked whenever any change is made to the XML of the
     * document with ID documentId. If you're interested in specific nodes, consider
     * using an index instead.
     *
     * Returns a function which can be called to remove the callback.
     *
     * @fontosdk
     *
     * @param documentId -
     * @param callback   -
     *
     * @returns call to remove the callback
     */
    addDocumentChangeCallback(documentId: DocumentId, callback: () => void): () => void;
    /**
     * @remarks
     * Returns whether the document with the given documentId is still loaded.
     *
     * @fontosdk
     *
     * @param documentId -
     */
    hasDocument(documentId: DocumentId): boolean;
    /**
     * @remarks
     * Remove a document. Callers should make sure this document is not
     * referenced anymore before calling this method.
     *
     * @fontosdk
     */
    removeDocument(documentId: DocumentId): void;
    /**
     * @remarks
     * Places the document in an error state, unloading it as a result.
     *
     * Should only be called when an error is unrecoverable for the document.
     *
     * @fontosdk
     *
     * @param documentId - The document which has an error
     * @param error      - The error which has occured
     */
    setDocumentError(documentId: DocumentId, error: Error): void;
    /**
     * @remarks
     * Returns whether the document with the given documentId has the aspects specified
     * by requiredAspects. Usually, requiredAspects is set to either
     * `{ 'cap/operable': true }` to check for documents loaded in the content view, or
     * to `{ 'cap/editable': true }` for documents that are editable.
     *
     * @fontosdk
     *
     * @param documentId      -
     * @param requiredAspects -
     */
    documentMeetsRequiredAspects(documentId: DocumentId, requiredAspects: {
        /**
         * @fontosdk
         */
        [key: string]: boolean;
    }): boolean;
    /**
     * @remarks
     * Get the metadata on a document. This is the metadata associated to the document
     * by the cms when the document was loaded.
     *
     * @fontosdk
     *
     * @param documentId -
     * @param callback   -
     *
     * @returns Call to remove the callback
     */
    addDocumentMetadataChangeCallback(documentId: DocumentId, callback: () => void): () => void;
    /**
     * @remarks
     * Get the metadata on a document. This is the metadata associated to the document
     * by the cms when the document was loaded. This will be null if the cms did not
     * provide any metadata.
     *
     * @fontosdk
     *
     * @param documentId -
     */
    getDocumentMetadata(documentId: DocumentId): DocumentMetadata | null;
    /**
     * @remarks
     * Set the metadata of a document. This is the metadata associated to the document
     * by the cms when the document was loaded. Setting this metadata may trigger a
     * save.
     *
     * @fontosdk
     *
     * @param documentId -
     * @param metadata   -
     */
    setDocumentMetadata(documentId: DocumentId, metadata: DocumentMetadata): void;
    /**
     * @remarks
     * Get the remote document ID associated with the given document, or null if
     * there is no loaded document with the given ID.
     *
     * @fontosdk
     */
    getRemoteDocumentId(documentId: DocumentId): RemoteDocumentId | null;
    /**
     * @remarks
     * Returns the document node for the document with the given documentId, or null if
     * the specified document is not loaded.
     *
     * @fontosdk
     *
     * @param documentId -
     */
    getDocumentNode(documentId: DocumentId): FontoDocumentNode | null;
    /**
     * @remarks
     * Returns the node with the given nodeId.
     *
     * @fontosdk
     *
     * @param nodeId -
     */
    getNodeById(nodeId: NodeId): FontoNode | null;
    /**
     * @remarks
     * Returns the documentId of the document containing the node with the given
     * nodeId.
     *
     * @fontosdk
     *
     * @param nodeId    -
     * @param blueprint -
     */
    getDocumentIdByNodeId(nodeId: NodeId, blueprint?: IDomFacade): DocumentId | undefined;
    /**
     * @remarks
     * Returns the documentId of the document specified by the given remote
     * (i.e., CMS) document identifier, or null if the specified document is not
     * currently loaded.
     *
     * @fontosdk
     *
     * @param remoteDocumentId -
     */
    getDocumentIdByRemoteDocumentId(remoteDocumentId: RemoteDocumentId): DocumentId | null;
    /**
     * @remarks
     * Returns the documentIds of all loaded documents. If requiredAspects is
     * specified, only documents matching these aspects are returned.
     *
     * Warning: this may return documents other than those visible in the
     * editor, including templates, documents loaded only for previewing and
     * Document History change logs. If you want to get all documents loaded in
     * the editor, the recommended way is to use the {@link documentsHierarchy}
     * instead of this method. For example:
     *
     * ```
     * for (const hierarchyNode of documentsHierarchy.findAllVisibleHierarchyNodes()) {
     *     // The DocumentId of the loaded document, or null if the document for
     *     // this hierarchy node is not loaded
     *     const documentId = hierarchyNode.documentReference.documentId;
     *
     *     // The traversal root node is the node from which the content for
     *     // this hierarchy node is rendered. Typically this is an element
     *     // configured as a sheet frame.
     *     const rootNode = hierarchyNode.documentReference.getTraversalRootNode();
     * }
     * ```
     *
     * Do note that if your hierarchy contains multiple hierarchy nodes pointing
     * at (parts of) the same document, code such as this may see its DocumentId
     * multiple times.
     *
     * @fontosdk
     *
     * @param requiredAspects -
     */
    getAllDocumentIds(requiredAspects?: {
        /**
         * @fontosdk
         */
        [key: string]: boolean;
    }): DocumentId[];
}
/**
 * @remarks
 * The documents manager manages the set of loaded documents.
 *
 * Please see {@link DocumentsManager | the class definition} for more information
 * on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const documentsManager: DocumentsManager;
export default documentsManager;
export type { DocumentsManager };
