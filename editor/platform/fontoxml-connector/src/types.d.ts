import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
/**
 * A generic type for a request's response body.
 *
 * @fontosdk importable
 */
export declare type CmsClientUnknownResponseBody = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
/**
 * The response to a request sent using the {@link CmsClient}.
 *
 * @fontosdk importable
 */
export declare type CmsClientResponse<TBody extends Blob | CmsClientUnknownResponseBody | FormData | null = Blob | CmsClientUnknownResponseBody | FormData | null> = {
    /**
     * Whether the request was successful (i.e., returned a 2xx status code).
     *
     * @fontosdk
     */
    ok: boolean;
    /**
     * The HTTP status code returned by the CMS.
     *
     * @fontosdk
     */
    status: number;
    /**
     * Response headers as a mapping of lower-cased header names to their value.
     *
     * In case of duplicates, only the value seen last is preserved.
     *
     * @fontosdk
     */
    header: {
        /**
         * @fontosdk
         */
        [key: string]: string;
    };
    /**
     * The parsed response body
     *
     * @fontosdk
     */
    body: TBody;
};
/**
 * Context for CMS calls, please refer to the documentation for each endpoint
 * for details.
 *
 * @fontosdk importable
 */
export declare type CmsClientRequestContext = {
    /**
     * Identifies the current session.
     *
     * @fontosdk
     */
    editSessionToken: string;
};
/**
 * @fontosdk importable
 */
export declare type CmsClientSendRequestOptions<TBody extends Blob | CmsClientUnknownResponseBody | FormData | null> = {
    /**
     * If a timeout is configured and this is set to a larger value, this
     * overrides the configured timeout for the request. Ignored otherwise.
     *
     * @fontosdk
     */
    requestTimeoutInSeconds?: number;
    /**
     * Specifies the format of the response body. Defaults to `'json'`.
     *
     * @remarks
     * Note that when parsing as JSON, the response `content-type` header must be `application/json`.
     *
     * @fontosdk
     */
    responseType?: 'blob' | 'form-data' | 'json';
    /**
     * Callback used to validate whether the response returned by the CMS
     * matches the expected contracts. The function should throw if a problem
     * is detected.
     *
     * @fontosdk
     */
    validateResponse?(response: CmsClientResponse): asserts response is CmsClientResponse<TBody>;
};
/**
 * Error returned if a CMS request fails. May contain additional information
 * about the response, if one is available.
 *
 * @fontosdk importable
 */
export declare type CmsClientError = Error & {
    /**
     * The HTTP status code returned by the CMS, if one is available.
     *
     * @fontosdk
     */
    status?: number;
    /**
     * The CMS response, if one is available.
     *
     * @fontosdk
     */
    response?: CmsClientResponse;
};
