import type { DocumentId } from 'fontoxml-documents/src/types';
import type { LoadDocumentOptions, RemoteDocumentId } from './types';
/**
 * @remarks
 * The DocumentLoader manages and de-duplicates load requests for documents and
 * adds corresponding instances to the DocumentsManager.
 *
 * Documents in the CMS are identified to by their `documentId` in the CMS
 * connectors API. As a loaded document is assigned a {@link DocumentId} to
 * identify its local instance, other APIs generally refer to the CMS ID as the
 * {@link RemoteDocumentId}.
 *
 * @fontosdk
 */
declare class DocumentLoader {
    private constructor();
    /**
     * @remarks
     * Request the document with the given ID to be loaded
     *
     * @fontosdk
     *
     * @param remoteDocumentId -
     * @param options          -
     *
     * @returns Promise resolving to the document ID once it is available in the
     *          DocumentsManager
     */
    loadDocument(remoteDocumentId: RemoteDocumentId, options?: LoadDocumentOptions): Promise<DocumentId>;
    /**
     * @remarks
     * Request the document referred to by the given ID to be loaded, passing
     * the given referrer to the CMS if a request is sent.
     *
     * @fontosdk
     *
     * @param remoteDocumentId -
     * @param referrerId       -
     * @param options          -
     *
     * @returns Promise resolving to the document ID once it is available in the
     *          DocumentsManager
     */
    loadRelatedDocument(remoteDocumentId: RemoteDocumentId, referrerId: RemoteDocumentId, options?: Omit<LoadDocumentOptions, 'includeAdditionalDocuments'>): Promise<DocumentId>;
}
/**
 * @fontosdk importable
 */
declare const documentLoader: DocumentLoader;
export default documentLoader;
