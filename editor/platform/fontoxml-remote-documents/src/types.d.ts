import type { DocumentId } from 'fontoxml-documents/src/types';
import type { XQExpression } from 'fontoxml-selectors/src/types';
import type OutOfSyncReasons from './OutOfSyncReasons';
/**
 * The identifier of an XML document used in communications with the CMS.
 *
 * @remarks
 * A remote document identifier is used for all communications with the CMS
 * relating to that document, for example when saving, loading, or browsing assets.
 *
 * The RemoteDocumentId is always determined by the CMS and could be anything (for
 * example `test.xml` or `guid-7427-ad42-6000`). In this way it is distinctly
 * different from a {@link DocumentId}, which is an identifier determined by Fonto
 * and only used internally.
 *
 * @fontosdk importable
 */
export declare type RemoteDocumentId = string;
/**
 * @fontosdk importable
 */
export declare type LoadDocumentOptions = {
    /**
     * If set to true, no request will be sent and the
     * option forceReloadingErroredDocuments always acts as
     * if it is false. The return value will resemble the
     * last actual attempt to load this document, or
     * resolve to undefined if the document has never been
     * loaded.
     *
     * @fontosdk
     */
    onlyFromCache?: boolean;
    /**
     * If set to true, the local document will be a copy
     * that is no longer linked to its remote counterpart
     * and will not participate in locking and saving. Use
     * this for documents that function like templates used
     * to create new documents.
     *
     * @fontosdk
     */
    detachFromCms?: boolean;
    /**
     * If set to true, a new request will be sent for the
     * documents which had an error in initial loading.
     *
     * @fontosdk
     */
    forceReloadingErroredDocuments?: boolean;
    /**
     * If set to true, the CMS will be requested to return
     * additional documents. This is useful for e.g.
     * retrieving full hierarchies in a single request.
     *
     * @fontosdk
     */
    includeAdditionalDocuments?: boolean;
};
/**
 * @remarks
 * The remote document state properties for a document. Part of {@link
 * RemoteDocumentState}.
 *
 * @fontosdk importable
 */
export declare type RemoteDocumentStateProperties = {
    /**
     * @remarks
     * The document identifier of the document that this remote state applies to.
     *
     * @fontosdk
     */
    documentId: DocumentId;
    /**
     * @remarks
     * Indicates whether an error occurred during the lock process. Fonto will
     * automatically try again.
     *
     * @fontosdk
     */
    hasLockError: boolean;
    /**
     * @remarks
     * The error message for the lock error. Only filled when `hasLockError` is true.
     *
     * @fontosdk
     */
    lockErrorMessage: string | null;
    /**
     * @remarks
     * Either "acquired", "available" or "unavailable".
     *
     * @fontosdk
     */
    lockState: 'acquired' | 'available' | 'unavailable';
    /**
     * @remarks
     * The value of the reason property in Lock entities from the CMS Connectors API.
     *
     * @fontosdk
     */
    lockReason: string | null;
    /**
     * @remarks
     * Indicates whether the document currently has unsaved changes.
     *
     * @fontosdk
     */
    isDirty: boolean;
    /**
     * @remarks
     * False when the version of the document in the CMS has changed outside of the
     * current Fonto session.
     *
     * @fontosdk
     */
    isInSync: boolean;
    /**
     * @remarks
     * Indicates the reason why the document is not in sync, or null if `isInSync` is
     * `true`.
     *
     * @fontosdk
     */
    outOfSyncReason: OutOfSyncReasons | null;
    /**
     * @remarks
     * Indicates whether a lock or unlock is currently being executed.
     *
     * @fontosdk
     */
    isModifyingLock: boolean;
    /**
     * @remarks
     * Indicates whether a save is currently being executed.
     *
     * @fontosdk
     */
    isSaving: boolean;
    /**
     * @remarks
     * A date indicating when the last save occurred. Is set to null if no save has
     * been done yet.
     *
     * @fontosdk
     */
    lastSavedDate: Date | null;
    /**
     * @remarks
     * Indicates whether an error occurred during the save process. Fonto will
     * automatically try again.
     *
     * @fontosdk
     */
    hasSaveError: boolean;
    /**
     * @remarks
     * The error message for the save error. Only filled when `hasSaveError` is true.
     *
     * @fontosdk
     */
    saveErrorMessage: string | null;
    /**
     * @remarks
     * Indicates whether saving the document resulted in a 400 response from the CMS.
     * This response indicates a problem with the content or metadata that has to be
     * resolved for saving to be successful.
     *
     * @fontosdk
     */
    hasUnsaveableContent: boolean;
};
/**
 * @remarks
 * The remote document state for a document. Remote document state gives you
 * information on whether the document is dirty, saved or locked correctly or has
 * save or lock errors.
 *
 * Can be retrieved by the {@link useRemoteDocumentState} hook.
 *
 * @fontosdk importable
 */
export declare type RemoteDocumentState = {
    /**
     * @remarks
     * This is the raw data corresponding to the remote document state. Use this to get
     * more details based on the type.
     *
     * @fontosdk
     */
    state: RemoteDocumentStateProperties;
};
/**
 * @remarks
 * The document reference loading state returned by {@link getLoadingStateForDocumentReference}.
 *
 * @fontosdk importable
 */
export declare type DocumentReferenceLoadingState = {
    /**
     * @fontosdk
     */
    state: 'error';
    /**
     * @fontosdk
     */
    error: Error;
} | {
    /**
     * @fontosdk
     */
    state: 'idle';
} | {
    /**
     * @fontosdk
     */
    state: 'loaded';
    /**
     * @fontosdk
     */
    documentId: string;
    /**
     * @fontosdk
     */
    traversalRootNodeId: string;
} | {
    /**
     * @fontosdk
     */
    state: 'loading';
};
/**
 * @remarks
 *
 * CMS-specific data associated with the document. Will be included in related
 * requests. As this data is CMS-specific, the editor application can not make
 * use of this.
 *
 * This data will be sent in the following CMS endpoints:
 *
 * - GET /document or POST /document/get
 * - PUT /document or POST /document/put
 * - PUT /document/lock
 * - POST /document/state
 *
 * This documentContext can be used to store some information with a document
 * that is required for future requests. For instance a timestamp that indicates
 * when the remote document state of the document has been updated most
 * recently.
 *
 * This can be used in the document state call to prioritize which documents
 * should be given precedence over others when a CMS is unable to compute the
 * {@link RemoteDocumentState} of all documents in the `POST /document/state`
 * call.
 *
 * @example
 *
 * ```
 * { "myCustomCmsProperty": "abc" }
 * ```
 *
 * @fontosdk importable
 */
export declare type DocumentContext = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
