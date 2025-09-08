/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link iframeCommunicationManager} instance
 * directly.
 *
 * Allows the application hosting a Fonto window to control the active Fonto
 * instance and vice versa.
 *
 * Import `fontoxml-iframe-communication/iframeCommunicationManager` from the Fonto
 * application to communicate with the hosting application. Use the browser's
 * native {@link
 * https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage |
 * postMessage API} to control the Fonto instance from the hosting application.
 *
 * Messages posted to the Fonto window or iframe should have as their data a
 * JSON-encoded object with at least a type property specifying the type of the
 * message, as listed in the table below.
 *
 * ## Accepted messages
 *
 * | Message type                 | Description                                                                                                                                                                                                                                                                                                                                                                                              |
 * | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
 * | `fontoxml-execute-operation` | Execute an operation. The message data should contain the operationName to invoke, and data to pass to the operation. Only operations from a limited whitelist may be invoked from an external source. By default this list is empty. Set the {@link ConfigurationValueTypes."iframe-communication-operations-whitelist"} configuration setting to an array of operation names to specify the whitelist. |
 *
 * @fontosdk
 */
declare class IframeCommunicationManager {
    private constructor();
    /**
     * @remarks
     * Post a custom command message to the parent window.
     *
     * @fontosdk
     *
     * @param type     - The type of message to send to the parent (CMS)
     * @param metadata - An object containing command specific properties
     */
    postMessageToParent(type: string, metadata?: Object): void;
    /**
     * @remarks
     * Tell the hosting application to close the Fonto instance. The hosting
     * application is responsible for cleaning up auto-saves, releasing locks and
     * closing the window or iframe. If `discardSaves` is true, all saves of the
     * current session should be discarded.
     *
     * @fontosdk
     *
     * @param discardSaves - whether all the saves of the current edit session should be discarded
     */
    sendClose(discardSaves: boolean): void;
    /**
     * @remarks
     * Tell the hosting application to resize the Fonto window or iframe between a
     * full-screen view and one hosted in the CMS interface.
     *
     * @fontosdk
     *
     * @param isInFullScreenMode - whether the editor should be toggled to full screen or not
     */
    sendToggleFullScreen(isInFullScreenMode: boolean): void;
}
/**
 * @remarks
 * Allows the application hosting a Fonto window to control the active Fonto
 * instance and vice versa.
 *
 * Import `fontoxml-iframe-communication/iframeCommunicationManager` from the Fonto
 * application to communicate with the hosting application. Use the browser's
 * native {@link
 * https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage |
 * postMessage API} to control the Fonto instance from the hosting application.
 *
 * Messages posted to the Fonto window or iframe should have as their data a
 * JSON-encoded object with at least a type property specifying the type of the
 * message, as listed in the table below.
 *
 * ## Accepted messages
 *
 * | Message type                 | Description                                                                                                                                                                                                                                                                                                                                                                                              |
 * | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
 * | `fontoxml-execute-operation` | Execute an operation. The message data should contain the operationName to invoke, and data to pass to the operation. Only operations from a limited whitelist may be invoked from an external source. By default this list is empty. Set the {@link ConfigurationValueTypes."iframe-communication-operations-whitelist"} configuration setting to an array of operation names to specify the whitelist. |
 *
 * Please see {@link IframeCommunicationManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const iframeCommunicationManager: IframeCommunicationManager;
export default iframeCommunicationManager;
