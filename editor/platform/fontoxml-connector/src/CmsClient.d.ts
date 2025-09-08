import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
import RequestData from './RequestData';
import type { CmsClientRequestContext, CmsClientResponse, CmsClientSendRequestOptions, CmsClientUnknownResponseBody } from './types';
/**
 * @remarks
 * Base class, used by connectors to send requests to the CMS.
 *
 * You should not create a new instance of this class. Instead, use the instance
 * returned by {@link ConnectorsManager.getCmsClient}.
 *
 * If you need to extend the CmsClient, create a class extending CmsClient.
 * In your package's setDefaultConfiguration.ts file you can then create a new
 * instance of your custom CmsClient class, and set it globally by using
 * {@link ConnectorsManager.setCmsClient}. Your custom CmsClient will then be
 * used by all connectors.
 *
 * @fontosdk importable
 */
declare class CmsClient {
    /**
     * @remarks
     * You should not create a new instance of this class. Instead, use the instance
     * returned by {@link ConnectorsManager.getCmsClient}.
     *
     * If you need to extend the CmsClient, create a class extending CmsClient.
     * In your package's setDefaultConfiguration.ts file you can then create a new
     * instance of your custom CmsClient class, and set it globally by using
     * {@link ConnectorsManager.setCmsClient}. Your custom CmsClient will then be
     * used by all connectors.
     *
     * @fontosdk
     */
    constructor();
    /**
     * @remarks
     * Send a request using the specified HTTP method to the named endpoint on
     * the scope-provided CMS base URL, passing the data represented by the
     * given RequestData instance. Returning the response body as a Blob.
     *
     * @fontosdk
     *
     * @returns Resolves to an object representing the response as a `Blob`.
     * Rejects if the request failed or if the CMS returned an error HTTP status
     * code.
     */
    sendRequest(method: string, endpoint: string, requestData: RequestData, options: CmsClientSendRequestOptions<Blob | null> & {
        /**
         * {@inheritDoc CmsClientSendRequestOptions.responseType}
         *
         * @fontosdk
         */
        responseType: 'blob';
    }): Promise<CmsClientResponse<Blob | null>>;
    /**
     * @remarks
     * Send a request using the specified HTTP method to the named endpoint on
     * the scope-provided CMS base URL, passing the data represented by the
     * given RequestData instance. Returning the response body as a FormData.
     *
     * @fontosdk
     *
     * @returns Resolves to an object representing the response as a `FormData`.
     * Rejects if the request failed or if the CMS returned an error HTTP status
     * code.
     */
    sendRequest(method: string, endpoint: string, requestData: RequestData, options: CmsClientSendRequestOptions<FormData | null> & {
        /**
         * {@inheritDoc CmsClientSendRequestOptions.responseType}
         *
         * @fontosdk
         */
        responseType: 'form-data';
    }): Promise<CmsClientResponse<FormData | null>>;
    /**
     * @remarks
     * Send a request using the specified HTTP method to the named endpoint on
     * the scope-provided CMS base URL, passing the data represented by the
     * given RequestData instance.
     *
     * @fontosdk
     *
     * @returns Resolves to an object representing the response. Rejects if the
     * request failed or if the CMS returned an error HTTP status code.
     */
    sendRequest<TBody extends CmsClientUnknownResponseBody | null>(method: string, endpoint: string, requestData: RequestData, options?: CmsClientSendRequestOptions<TBody>): Promise<CmsClientResponse<TBody>>;
    /**
     * @remarks
     * Send a request using the specified HTTP method to the given url, passing
     * the data represented by the given RequestData instance. Returning the
     * response body as a Blob.
     *
     * For requests to endpoints on the standard CMS backend, use the
     * `sendRequest` method instead.
     *
     * @fontosdk
     *
     * @returns Resolves to an object representing the response as a `Blob`.
     * Rejects if the request failed or if the CMS returned an error HTTP status
     * code, or if the validateResponse function throws an error.
     */
    sendRequestToUrl(method: string, url: string, requestData: RequestData, options: CmsClientSendRequestOptions<Blob | null> & {
        /**
         * {@inheritDoc CmsClientSendRequestOptions.responseType}
         *
         * @fontosdk
         */
        responseType: 'blob';
    }): Promise<CmsClientResponse<Blob | null>>;
    /**
     * @remarks
     * Send a request using the specified HTTP method to the given url, passing
     * the data represented by the given RequestData instance. Returning the
     * response body as a FormData.
     *
     * For requests to endpoints on the standard CMS backend, use the
     * `sendRequest` method instead.
     *
     * @fontosdk
     *
     * @returns Resolves to an object representing the response as a `FormData`.
     * Rejects if the request failed or if the CMS returned an error HTTP status
     * code, or if the validateResponse function throws an error.
     */
    sendRequestToUrl(method: string, url: string, requestData: RequestData, options: CmsClientSendRequestOptions<FormData | null> & {
        /**
         * {@inheritDoc CmsClientSendRequestOptions.responseType}
         *
         * @fontosdk
         */
        responseType: 'form-data';
    }): Promise<CmsClientResponse<FormData | null>>;
    /**
     * @remarks
     * Send a request using the specified HTTP method to the given url, passing
     * the data represented by the given RequestData instance.
     *
     * For requests to endpoints on the standard CMS backend, use the
     * `sendRequest` method instead.
     *
     * @fontosdk
     *
     * @returns Resolves to an object representing the response. Rejects if the
     * request failed or if the CMS returned an error HTTP status code, or if
     * the validateResponse function throws an error.
     */
    sendRequestToUrl<TBody extends CmsClientUnknownResponseBody | null>(method: string, url: string, requestData: RequestData, options?: CmsClientSendRequestOptions<TBody>): Promise<CmsClientResponse<TBody>>;
    /**
     * @remarks
     * Creates an object that can be used as the context request parameter, as commonly
     * seen by requests made in the Standard CMS Connector.
     *
     * The context includes an `editSessionToken`, which can be used to uniquely
     * identify the instance of Fonto. See {@link
     * fonto-documentation/docs/integrate/learn-more-about/initialization-parameters.xml
     * | Invocation of the Fonto Editor} for details.
     *
     * For requests that are associated with a specific document, we recommend
     * including a `documentId` property in the same context object containing the
     * RemoteDocumentId of that document. This is done automatically by passing that
     * RemoteDocumentId to this method.
     *
     * @fontosdk
     *
     * @param remoteDocumentId - Represents the remote document identifier.
     */
    createContext(remoteDocumentId?: RemoteDocumentId): CmsClientRequestContext;
}
export default CmsClient;
