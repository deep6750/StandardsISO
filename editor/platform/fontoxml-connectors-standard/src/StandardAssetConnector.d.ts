import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import type { AssetId, AssetUploadResponseBody, FolderId } from './types';
/**
 * @remarks
 * The asset connector handles communication with the `/asset` CMS endpoint.
 *
 * Do not construct an instance of this connector yourself. Instead, get the
 * preconfigured instance by using:
 * `connectorsManager.getConnector('asset-connector')`.
 *
 * @fontosdk importable
 */
declare class StandardAssetConnector {
    private constructor();
    /**
     * @remarks
     * Upload a file to the CMS.
     *
     * @fontosdk
     *
     * @param context  - The remote ID of the document in which this file is uploaded.
     * @param file     - Directly obtained from form field with type="file" (inputElement.files[0])
     * @param fileType - The type of file that is being uploaded, possible values are determined by the
     *                   CMS.
     * @param metadata - Arbitrary metadata that is stored with the uploaded file (and returned on
     *                   download).
     * @param folderId - If left empty, root is assumed (use this if the backend has no folder hierarchy).
     *
     * @returns Resolves to a response object. Refer to the CMS endpoint documentation for details on the
     * format used.
     */
    upload(context: RemoteDocumentId | {
        /**
         * @fontosdk
         */
        remoteDocumentId: RemoteDocumentId;
    }, file: File, fileType: string, metadata: {
        /**
         * @fontosdk
         */
        [key: string]: unknown;
    }, folderId?: FolderId): Promise<AssetUploadResponseBody>;
}
export default StandardAssetConnector;
