import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import type { BrowseResponseBody } from './types';
/**
 * @remarks
 * The browse connector handles communication with the `/browse` CMS endpoint.
 *
 * Do not construct an instance of this connector yourself. Instead, get the
 * preconfigured instance by using:
 * `connectorsManager.getConnector('browse-connector')`.
 *
 * @fontosdk importable
 */
declare class StandardBrowseConnector {
    private constructor();
    /**
     * @remarks
     * Browse the CMS for documents or other assets.
     *
     * @fontosdk
     *
     * @param context     - The document or its remote ID in which the user wants to browse for assets.
     * @param assetTypes  - The type of assets to return, possible values are determined by the backend.
     * @param resultTypes - The type of items to retrieve from the backed. Can be 'file' and/or 'folder'.
     * @param folderId    - If left empty, root is assumed (use this if the backend has no folder
     *                      hierarchy).
     * @param query       - Optional implementation-dependent query to be passed to the CMS.
     * @param limit       - Optional maximum number of results to be passed to the CMS.
     * @param offset      - Optional index of the first results, allows implementing paging in case there
     *                      are more results than can be displayed.
     * @param noCache     - Set to true to configure request headers to force the browser never to cache
     *                      the result.
     *
     * @returns Resolves to a response object. Refer to the CMS endpoint documentation for details on the
     * format used.
     */
    browse(context: RemoteDocumentId | {
        /**
         * @fontosdk
         */
        remoteDocumentId: RemoteDocumentId;
    } | undefined, assetTypes: string[], resultTypes: string[], folderId?: string, query?: {
        /**
         * @fontosdk
         */
        [key: string]: string;
    }, limit?: number, offset?: number, noCache?: boolean): Promise<BrowseResponseBody>;
}
export default StandardBrowseConnector;
