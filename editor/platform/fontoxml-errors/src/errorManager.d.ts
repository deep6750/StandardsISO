import type { ErrorCallback, ErrorCategory, ErrorData } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link errorManager} instance directly.
 *
 * Allows applications to be notified when errors occur.
 *
 * @fontosdk
 */
export declare class ErrorManager {
    private constructor();
    /**
     * @remarks
     * The origin of the error can not be determined.
     *
     * @fontosdk
     */
    UNKNOWN: ErrorCategory;
    /**
     * @remarks
     * Fonto failed to load all of its initial documents (i.e., those passed in the
     * scope parameter).
     *
     * These errors do not currently provide any {@link ErrorData}.
     *
     * @fontosdk
     */
    INITIAL_DOCUMENT_LOAD_FAILED: ErrorCategory;
    /**
     * @remarks
     * Saving one or more documents failed due to an unrecoverable error.
     *
     * These errors do not currently provide any {@link ErrorData}.
     *
     * @fontosdk
     */
    DOCUMENT_SAVE_FAILED: ErrorCategory;
    /**
     * @remarks
     * An operation encountered an error during its execution or state computation.
     *
     * These errors do not currently provide any {@link ErrorData}.
     *
     * @fontosdk
     */
    OPERATION_FAILED: ErrorCategory;
    /**
     * @remarks
     * A request to the CMS returned an error.
     *
     * This could be part of normal operations. Please refer to the CMS connectors API
     * documentation for details.
     *
     * The {@link CmsErrorData} for these errors contains details about the request. If
     * the CMS returned an error, the error object will contain a status property with
     * the HTTP status code that was returned.
     *
     * @fontosdk
     */
    CMS_REQUEST_FAILED: ErrorCategory;
    /**
     * @remarks
     * Network connection failed
     *
     * This occurs if there is a network issue.
     *
     * @fontosdk
     */
    NETWORK_CONNECTION_ERROR: ErrorCategory;
    /**
     * @remarks
     * A UI component failed to render or update correctly.
     *
     * This occurs if an error is caught by the editor's root React components. The
     * {@link UiErrorData} contains the component stack in which the error occurred.
     *
     * @fontosdk
     */
    UI_FAILED: ErrorCategory;
    /**
     * @remarks
     * XQuery failed
     *
     * This occurs if an error when parsing, compiling or executing XQuery or XPath
     * expressions
     *
     * @fontosdk
     */
    XQUERY_FAILED: ErrorCategory;
    /**
     * @remarks
     * Register a callback that will be called if a fatal error occurs.
     *
     * @fontosdk
     *
     * @param callback -
     *
     * @returns call to remove the callback
     */
    addFatalErrorCallback(callback: ErrorCallback): () => void;
    /**
     * @remarks
     * Register a callback that will be called if a non-fatal error occurs.
     *
     * @fontosdk
     *
     * @param callback -
     *
     * @returns call to remove the callback
     */
    addNonFatalErrorCallback(callback: ErrorCallback): () => void;
}
/**
 * @remarks
 * Allows applications to be notified when errors occur.
 *
 * Please see {@link ErrorManager | the class definition} for more information on
 * available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const errorManager: ErrorManager;
export default errorManager;
