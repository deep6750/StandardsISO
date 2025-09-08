import type { AssetId } from 'fontoxml-connectors-standard/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
/**
 * @fontosdk
 */
declare type UseImageLoaderResult = {
    /**
     * @remarks
     * The error that occurred, if any.
     *
     * @fontosdk
     */
    error: Error | null;
    /**
     * @remarks
     * Whether the image is still loading.
     *
     * @fontosdk
     */
    isLoading: boolean;
    /**
     * @remarks
     * Whether the image is errored.
     *
     * @fontosdk
     */
    isErrored: boolean;
    /**
     * @remarks
     * Contains the properties data URL, height and width.
     *
     * @fontosdk
     */
    imageData: {
        /**
         * @remarks
         * The image data, encoded as data URL.
         *
         * @fontosdk
         */
        dataUrl: string;
        /**
         * @remarks
         * The image's native height, in pixels.
         *
         * @fontosdk
         */
        height: number;
        /**
         * @remarks
         * The image's native width, in pixels.
         *
         * @fontosdk
         */
        width: number;
    } | null;
};
/**
 * @remarks
 * Loads an image. This is used to create image previews for example. A new load
 * will be initiated when the remoteId changes.
 *
 * @example
 * ```tsx
 * // An example on how the `useImageLoader` hook can be used.
 *
 * function ImagePreview() {
 * 	const referrerDocumentId = documentsManager.getRemoteDocumentId(selectionManager.focusedDocumentId);
 *
 * 	const { error, isErrored, isLoading, imageData } = useImageLoader(
 * 		referrerDocumentId,
 * 		selectedItem.id,
 * 		"web"
 * 	);
 *
 * 	if (isErrored) {
 * 		return (
 * 			<StateMessage
 * 				connotation="warning"
 * 				title="The image could not be loaded"
 * 				message={error?.message}
 * 				visual="exclamation-triangle"
 * 			/>
 * 		);
 * 	}
 *
 * 	if (isLoading) {
 * 		return <StateMessage title="Loading..." visual={<SpinnerIcon />} />;
 * 	}
 *
 * 	return <ContainedImage src={imageData.dataUrl} />;
 * }
 *
 * ```
 *
 * @fontosdk importable
 *
 * @param remoteId - The remote id of the image that needs to be loaded.
 * @param referrerDocumentId - The referring document.
 * @param type - The file type of the image. Which is sent to the cms. For
 *               example 'web' or 'thumbnail'
 *
 * @returns Object that indicates information about the loaded image and its current state.
 */
declare function useImageLoader(remoteId: AssetId, referrerDocumentId: RemoteDocumentId, type: 'thumbnail' | 'web'): UseImageLoaderResult;
export default useImageLoader;
