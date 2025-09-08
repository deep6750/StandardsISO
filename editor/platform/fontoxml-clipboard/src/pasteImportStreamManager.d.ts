import type ImportStream from 'fontoxml-pipelined-importer/src/ImportStream';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link pasteImportStreamManager} instance
 * directly.
 *
 * Serves as an extension point to customize the way plain text is pasted into your
 * editor.
 *
 * @fontosdk
 */
declare class PasteImportStreamManager {
    private constructor();
    /**
     * @remarks
     * Set the given ImportStream to be used for pasting plain text content
     *
     * @fontosdk
     *
     * @param importStream -
     */
    setPasteImportStream(importStream: ImportStream): void;
}
/**
 * @remarks
 * Serves as an extension point to customize the way plain text is pasted into your
 * editor.
 *
 * Please see {@link PasteImportStreamManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const pasteImportStreamManager: PasteImportStreamManager;
export default pasteImportStreamManager;
