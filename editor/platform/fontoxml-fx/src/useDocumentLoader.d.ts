import type { DocumentId, HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
/**
 * @fontosdk
 */
declare type UseDocumentLoaderResult = {
    /**
     * @remarks
     * Whether the document is still loading.
     *
     * @fontosdk
     */
    isLoading: boolean;
    /**
     * @remarks
     * Whether the document is errored.
     *
     * @fontosdk
     */
    isErrored: boolean;
    /**
     * @remarks
     * The document ID of the loaded document or null if the document is not
     * (yet) loaded.
     *
     * @fontosdk
     */
    documentId: DocumentId | null;
    /**
     * @remarks
     * The error that occurred, if any.
     *
     * @fontosdk
     */
    error: Error | null;
    /**
     * @remarks
     * Function that retries to load a document.
     *
     * @fontosdk
     */
    retryLoadDocument(this: void): void;
};
/**
 * @remarks
 * Loads a document. This is used to create document previews for example. A new
 * load will be initiated when the given remoteDocumentId or hierarchyNodeId
 * changes.
 *
 * @example
 * ```tsx
 * // An example on how the `useDocumentLoader` hook can be used.
 *
 * function DocumentPreview() {
 * 		const { isErrored, error, isLoading, documentId } = useDocumentLoader(
 * 			selectedItem.id
 * 		);
 *
 * 		if (isErrored) {
 * 			return (
 * 				<Flex flex="1" paddingSize="l" isScrollContainer>
 * 					<FxNodePreviewErrorPlaceholder error={error} remoteDocumentId={selectedItem.id}/>
 * 				</Flex>
 * 			);
 * 		}
 *
 * 		if (isLoading) {
 * 			return (<StateMessage title="Loading..." visual={<SpinnerIcon />} />);
 * 		}
 *
 * 		return (<FxNodePreview documentId={documentId} />);
 * 	}
 * }
 *
 * ```
 *
 * @fontosdk importable
 *
 * @param remoteDocumentId - The remote id of the document that needs to be loaded.
 * @param referrerRemoteDocumentId - The RemoteDocumentId that should be sent as the
 *                                   referrerDocumentId in the CMS request to load the document.
 *                                   Only used if the document is not already loaded or being loaded.
 * @param hierarchyNodeId - The id of the hierarchy node that needs to be loaded.
 *                          Overrides remoteId and referrerDocumentId if set.
 *
 * @returns Object that indicates information about the loaded document and its current state.
 */
declare function useDocumentLoader(remoteDocumentId: RemoteDocumentId | null, referrerRemoteDocumentId?: RemoteDocumentId | null, hierarchyNodeId?: HierarchyNodeId | null): UseDocumentLoaderResult;
export default useDocumentLoader;
