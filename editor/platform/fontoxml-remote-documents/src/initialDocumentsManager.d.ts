import type DocumentsHierarchyNode from 'fontoxml-documents/src/DocumentsHierarchyNode';
import type { DocumentCapabilityLevel, DocumentId, DocumentsHierarchy } from 'fontoxml-documents/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
import type { RemoteDocumentId } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or
 * instantiate this class directly, instead use the
 * {@link initialDocumentsManager} instance directly.
 *
 * This manager provides a notifier to signal when the initial documents have
 * loaded.
 *
 * @fontosdk
 */
declare class InitialDocumentsManager {
    private constructor();
    /**
     * @remarks
     * Invoked after the initial documents have loaded
     *
     * @fontosdk
     */
    initialDocumentsLoadedNotifier: Notifier;
}
/**
 * @remarks
 * The InitialDocumentsManager provides a notifier to signal when the initial
 * documents have loaded.
 *
 * Please see {@link InitialDocumentsManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const initialDocumentsManager: InitialDocumentsManager;
export default initialDocumentsManager;
