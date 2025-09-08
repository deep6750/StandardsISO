/**
 * Represents one or more headers, for use in {@link RequestData}.
 *
 * @fontosdk
 */
declare type RequestDataHeader = {
    /**
     * @fontosdk
     */
    [key: string]: string;
};
/**
 * The accepted values for the request cache property, for use in {@link RequestData}.
 *
 * @fontosdk
 */
declare type RequestDataCache = 'default' | 'no-cache' | 'reload';
/**
 * Represents one or more query parameters, for use in {@link RequestData}.
 *
 * @fontosdk
 */
declare type RequestDataQueryParameter = {
    /**
     * @fontosdk
     */
    [key: string]: boolean | string;
};
/**
 * Represents one or more post parameters, for use in {@link RequestData}.
 *
 * Values should be JSON serializable.
 *
 * @fontosdk
 */
declare type RequestDataPostParameter = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
/**
 * @remarks
 * Represents data contained in a request to the CMS, to be used in the {@link
 * CmsClient#sendRequest} and {@link CmsClient#sendRequestToUrl} methods.
 *
 * Make sure to create a new instance for every request.
 *
 * @fontosdk importable
 */
declare class RequestData {
    /**
     * @fontosdk
     */
    constructor();
    /**
     * @remarks
     * Add HTTP headers to the request by providing a key-value mapping.
     *
     * @fontosdk
     *
     * @param headerValueByName - Key value pair of request headers.
     *
     * @returns for chaining
     */
    addHeaders(headerValueByName: RequestDataHeader): this;
    /**
     * @remarks
     * Set the HTTP Content-Type header value for the request.
     *
     * @fontosdk
     *
     * @param contentType -
     *
     * @returns for chaining
     */
    setContentType(contentType: string | null): this;
    /**
     * @remarks
     * Set the HTTP cache property for the request.
     *
     * @fontosdk
     *
     * @param cache -
     *
     * @returns for chaining
     */
    setCache(cache: RequestDataCache): this;
    /**
     * @remarks
     * Add a single HTTP header to the request.
     *
     * @fontosdk
     *
     * @param name  -
     * @param value -
     *
     * @returns for chaining
     */
    addHeader(name: string, value: string): this;
    /**
     * @remarks
     * Add query parameters to the request by providing a key-value mapping.
     *
     * @fontosdk
     *
     * @param valueByName - Key value pair of query parameters.
     *
     * @returns for chaining
     */
    addQueryParameters(valueByName: RequestDataQueryParameter): this;
    /**
     * @remarks
     * Add a single query parameter to the request.
     *
     * @fontosdk
     *
     * @param name  -
     * @param value -
     *
     * @returns for chaining
     */
    addQueryParameter(name: string, value: string): this;
    /**
     * @remarks
     * Add HTTP POST data to the body of the request.
     *
     * @fontosdk
     *
     * @param valueByName - Key value pair of post parameters
     *
     * @returns for chaining
     */
    addPostParameters(valueByName: RequestDataPostParameter): this;
    /**
     * @remarks
     * Add HTTP POST data to the body of the request.
     *
     * @fontosdk
     *
     * @param name  -
     * @param value - must be JSON-serializable
     *
     * @returns for chaining
     */
    addPostParameter(name: string, value: unknown): this;
    /**
     * @remarks
     * Add HTTP POST data to the body of the request.
     *
     * @fontosdk
     *
     * @param body -
     *
     * @returns for chaining
     */
    addPostBody(body: RequestDataPostParameter): this;
    /**
     * @remarks
     * Add multipart-encoded binary data to the HTTP POST body of the request.
     *
     * @fontosdk
     *
     * @param name     -
     * @param value    -
     * @param filename -
     *
     * @returns for chaining
     */
    addMultipart(name: string, value: Blob | File | string, filename?: string): this;
}
export default RequestData;
