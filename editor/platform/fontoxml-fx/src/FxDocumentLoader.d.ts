import type { FC, ReactElement } from 'react';
import type { DocumentId, HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
/**
 * @fontosdk
 */
declare type ChildrenProperties = {
    /**
     * Whether the document is still loading.
     *
     * @fontosdk
     */
    isLoading: boolean;
    /**
     * Whether the document is errored.
     *
     * @fontosdk
     */
    isErrored: boolean;
    /**
     * The document ID of the loaded document.
     *
     * @fontosdk
     */
    documentId: DocumentId;
    /**
     * The error that occurred, if any.
     *
     * @fontosdk
     */
    error: Error | null;
};
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Implement children as a function. The function should return a React
     * component.
     *
     * @fontosdk
     */
    children(properties: ChildrenProperties): ReactElement;
    /**
     * @remarks
     * A callback that is called when the document is errored.
     *
     * @fontosdk
     *
     * @param remoteId - The remote id of the document that errored while loading.
     * @param error    - The error that occured during loading.
     */
    onError?(remoteId: RemoteDocumentId, error: string): void;
    /**
     * @remarks
     * A callback that is called when the document has finished loading.
     *
     * @fontosdk
     *
     * @param documentId - The document ID of the loaded document
     */
    onLoadIsDone?(documentId: DocumentId): void;
    /**
     * @remarks
     * The remote id of the the document that needs to be loaded.
     *
     * @fontosdk
     */
    remoteId: RemoteDocumentId;
    /**
     * @remarks
     * The referring document, that refers to the remoteId that needs to be loaded.
     *
     * @fontosdk
     */
    referrerDocumentId?: RemoteDocumentId;
};
/**
 * @remarks
 * Loads a document. This is used to create document previews for example. A new
 * load will be initiated when the the remoteId changes.
 *
 * @example
 * ```
 * // An example on how the `FxDocumentLoader` can be used.
 *
 * class DocumentPreview extends Component {
 * ⋮
 * 	render() {
 * 		return(
 * 			<FxDocumentLoader remoteId={selectedItem.id}>
 * 				{({ isErrored, error, isLoading, documentId }) => {
 * 					if (isErrored) {
 * 						return (
 * 							<Flex flex="1" paddingSize="l" isScrollContainer>
 * 								<FxNodePreviewErrorPlaceholder error={error} remoteDocumentId={selectedItem.id}/>
 * 							</Flex>
 * 						);
 * 					}
 *
 * 					if (isLoading) {
 * 						return (<StateMessage title="Loading..." visual={<SpinnerIcon />} />);
 * 					}
 *
 * 					return (<FxNodePreview documentId={documentId} />);
 * 				}}
 * 			</FxDocumentLoader>
 * 		)
 * 	}
 * }
 *
 * ```
 *
 * @fontosdk importable
 */
declare const FxDocumentLoader: FC<Props>;
export default FxDocumentLoader;
