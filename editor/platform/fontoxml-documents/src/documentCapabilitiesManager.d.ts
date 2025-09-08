import Notifier from 'fontoxml-utils/src/Notifier';
import type { DocumentCapabilityLevel, DocumentId } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link documentCapabilitiesManager}
 * instance directly.
 *
 * Provides methods related to the current capability level for loaded
 * documents.
 *
 * Documents are loaded with 'previewable' capability level, and may increase
 * this level through 'operable', 'editable' and 'saveable' depending on their
 * current state. Each level is considered to include all preceding levels, so
 * an 'editable' document automatically has the 'operable' and 'previewable'
 * capability levels as well.
 *
 * - `previewable` - the document has been loaded; documents loaded for previews
 *   (such as in the CMS browser) remain at this level.
 * - `operable` - the document is being used in the editor and can be the target
 *   of operations.
 * - `editable` - the document may be modified by operations.
 * - `saveable` - changes to the document can be saved to the CMS.
 *
 * Changes in capability level are managed automatically. Any document
 * referenced by the (global) documentsHierarchy will have its level
 * automatically upgraded to `operable`, and, depending on its lock state, to
 * `editable` or `saveable`. This manager may be used to be notified when a
 * document gains or loses a capability level.
 *
 * For compatibility with older APIs, capability levels are also automatically
 * reflected as document aspects with names like `cap/operable`, and a value of
 * `true` if the document has that capability level.
 *
 * @fontosdk
 */
declare class DocumentCapabilitiesManager {
    private constructor();
    /**
     * @remarks
     * Check whether the given document has the given capability level (or
     * higher).
     *
     * Valid values for `capability` are:
     *
     * - previewable
     * - operable
     * - editable
     * - saveable
     *
     * @fontosdk
     */
    hasCapability(documentId: DocumentId, capability: DocumentCapabilityLevel): boolean;
    /**
     * @remarks
     * Registers a callback to be invoked for any document that reaches a
     * certain capability level.
     *
     * Valid values for `level` are:
     *
     * - previewable
     * - operable
     * - editable
     * - saveable
     *
     * @fontosdk
     *
     * @param level    - The level to trigger the callback for when gained
     * @param callback - The callback to trigger
     *
     * @returns stops further invocations of the callback when called
     */
    addNewDocumentCallback(level: DocumentCapabilityLevel, callback: (documentId: DocumentId) => void): () => void;
    /**
     * @remarks
     * Registers a callback to be invoked once when the given document loses the
     * given capability level. This includes unloading the document
     *
     * In contrast to most callback related code, this callback will fire only
     * once. The removal function may be used to cancel it.
     *
     * Valid values for `level` are:
     *
     * - previewable
     * - operable
     * - editable
     * - saveable
     *
     * @fontosdk
     *
     * @param documentId - The DocumentId for which to register the callback
     * @param level      - The level to trigger the callback for when lost
     * @param callback   - The callback to trigger
     *
     * @returns Stops further invocations of the callback when called. This may
     * be used to cancel this callback.
     */
    addCapabilityLostCallback(documentId: DocumentId, level: DocumentCapabilityLevel, callback: () => void): () => void;
}
/**
 * @remarks
 * Provides methods related to the current capability level for loaded
 * documents.
 *
 * Documents are loaded with 'previewable' capability level, and may increase
 * this level through 'operable', 'editable' and 'saveable' depending on their
 * current state. Each level is considered to include all preceding levels, so
 * an 'editable' document automatically has the 'operable' and 'previewable'
 * capability levels as well.
 *
 * - `previewable` - the document has been loaded; documents loaded for previews
 *   (such as in the CMS browser) remain at this level.
 * - `operable` - the document is being used in the editor and can be the target
 *   of operations.
 * - `editable` - the document may be modified by operations.
 * - `saveable` - changes to the document can be saved to the CMS.
 *
 * Changes in capability level are managed automatically. Any document
 * referenced by the (global) documentsHierarchy will have its level
 * automatically upgraded to `operable`, and, depending on its lock state and if
 * batch saving is enabled, to `editable` or `saveable`. This manager may be
 * used to be notified when a document gains or loses a capability level.
 *
 * For compatibility with older APIs, capability levels are also automatically
 * reflected as document aspects with names like `cap/operable`, and a value of
 * `true` if the document has that capability level.
 *
 * Please see {@link DocumentCapabilitiesManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const documentCapabilitiesManager: DocumentCapabilitiesManager;
export default documentCapabilitiesManager;
