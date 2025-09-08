import type { ErrorInfo } from 'react';
import type RequestData from 'fontoxml-connector/src/RequestData';
import type { CmsClientSendRequestOptions, CmsClientUnknownResponseBody } from 'fontoxml-connector/src/types';
/**
 * @remarks
 * A callback used for the {@link ErrorManager#addNonFatalErrorCallback} and {@link
 * ErrorManager#addFatalErrorCallback} methods. Will be called whenever a fatal or
 * a non fatal error occurs.
 *
 * @see {@link ErrorManager}
 *
 * @fontosdk importable
 *
 * @param errorCategory - Where the error occurred
 * @param error         - The actual error
 * @param errorData     - For UI errors, any additional data for the error
 */
export declare type ErrorCallback = (errorCategory: ErrorCategory, error: Error, errorData: ErrorData) => void;
/**
 * @remarks
 * The category indicates the area of Fonto where an error occurred.
 *
 * Current supported values are exposed as instance properties on {@link
 * ErrorManager}.
 *
 * @see {@link ErrorManager}
 *
 * @fontosdk importable
 */
export declare type ErrorCategory = string;
/**
 * @remarks
 * {@link ErrorData} for UI errors.
 *
 * @see {@link ErrorManager}
 *
 * @fontosdk importable
 */
export declare type UiErrorData = ErrorData & {
    /**
     * @remarks
     * The error info object, as passed by React to componentDidCatch.
     *
     * @fontosdk
     */
    info: ErrorInfo;
};
/**
 * @remarks
 * {@link ErrorData} for CMS errors.
 *
 * @see {@link ErrorManager}
 *
 * @fontosdk importable
 */
export declare type CmsErrorData = ErrorData & {
    /**
     * @remarks
     * The HTTP method used for the request
     *
     * @fontosdk
     */
    method: string;
    /**
     * @remarks
     * The CMS endpoint the request was sent to
     *
     * @fontosdk
     */
    endpoint: string;
    /**
     * @remarks
     * The full URL for the request
     *
     * @fontosdk
     */
    url: string;
    /**
     * @remarks
     * The data sent with the request
     *
     * @fontosdk
     */
    requestData: RequestData;
    /**
     * @remarks
     * The options for the request, as passed to {@link CmsClient#sendRequestToUrl}
     *
     * @fontosdk
     */
    options: CmsClientSendRequestOptions<CmsClientUnknownResponseBody | null>;
};
/**
 * @remarks
 * Error-specific data associated with an error.
 *
 * @see {@link ErrorManager}
 * @see {@link CmsErrorData}
 * @see {@link UiErrorData}
 *
 * @fontosdk importable
 */
export declare type ErrorData = unknown;
