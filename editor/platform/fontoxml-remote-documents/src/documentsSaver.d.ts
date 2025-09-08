import type { DocumentId } from 'fontoxml-documents/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
/**
 * @remarks
 * The DocumentsSaver saves all currently opened / loaded documents upon request
 * and auto saves any document after it has been changed.
 *
 * @fontosdk
 */
declare class DocumentsSaver {
    private constructor();
    /**
     * @remarks
     * Returns true if any saves are still pending or in progress.
     *
     * @fontosdk
     */
    isAnyDocumentDirty(): boolean;
}
/**
 * @fontosdk importable
 */
declare const documentsSaver: DocumentsSaver;
export default documentsSaver;
