import type { FC, ReactElement } from 'react';
import type { AssetId } from 'fontoxml-connectors-standard/src/types';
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
     * Contains the properties dataUrl, height and width.
     *
     * @fontosdk
     */
    imageData: {
        /**
         * @fontosdk
         */
        dataUrl: string;
        /**
         * @fontosdk
         */
        width: number;
        /**
         * @fontosdk
         */
        height: number;
    } | null;
};
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Implement children as a function. The function should return a react component.
     *
     * @fontosdk
     *
     * @param properties           -
     *
     * @returns
     */
    children(properties: ChildrenProperties): ReactElement;
    /**
     * @remarks
     * A callback that is called when the image is errored.
     *
     * @fontosdk
     *
     * @param remoteId - The remote id of the image that errored while loading.
     * @param error    - The error that occured during loading.
     */
    onError?(remoteId: AssetId, error: string): void;
    /**
     * @remarks
     * A callback that is called when the image has finished loading.
     *
     * @fontosdk
     *
     * @param imageData - Contains the properties dataUrl, height and width.
     */
    onLoadIsDone?(imageData: {
        /**
         * @fontosdk
         */
        dataUrl: string;
        /**
         * @fontosdk
         */
        width: number;
        /**
         * @fontosdk
         */
        height: number;
    }): void;
    /**
     * @remarks
     * The remote id of the image that needs to be loaded.
     *
     * @fontosdk
     */
    remoteId: AssetId;
    /**
     * @remarks
     * The referring document.
     *
     * @fontosdk
     */
    referrerDocumentId: RemoteDocumentId;
    /**
     * @remarks
     * The file type of the image. Which is send to the cms. For example 'web' or
     * 'thumbnail'
     *
     * @fontosdk
     */
    type: 'thumbnail' | 'web';
};
/**
 * @remarks
 * Loads an image. This is used to create image previews for example. A new load
 * will be initiated when the the remoteId changes.
 *
 * @example
 * ```
 * // An example on how the `FxImageLoader` can be used.
 *
 * function ImagePreview() {
 * 	const referrerDocumentId = documentsManager.getRemoteDocumentId(selectionManager.focusedDocumentId);
 *
 * 	return (
 * 		<FxImageLoader referrerDocumentId={referrerDocumentId} remoteId={selectedItem.id} type="web">
 * 			{({ isErrored, isLoading, imageData }) => {
 * 				if (isErrored) {
 * 					return (
 * 						<StateMessage
 * 							connotation="warning"
 * 							title="The image could not be loaded"
 * 							visual="exclamation-triangle"
 * 						/>
 * 					);
 * 				}
 *
 * 				if (isLoading) {
 * 					return <StateMessage title="Loading..." visual={<SpinnerIcon />} />;
 * 				}
 *
 * 				return <ContainedImage src={imageData.dataUrl} />;
 * 			}}
 * 		</FxImageLoader>
 * 	)
 * }
 *
 * ```
 *
 * @fontosdk importable
 */
declare const FxImageLoader: FC<Props>;
export default FxImageLoader;
