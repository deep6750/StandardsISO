import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
import type { DocumentHistoryMilestone, DocumentHistoryMilestoneContentComponent, DocumentHistoryMode, DocumentHistoryRevisionId } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link documentHistoryManager} instance
 * directly.
 *
 * Document History manager.
 *
 * @fontosdk
 */
export declare class DocumentHistoryManager {
    private constructor();
    /**
     * @remarks
     * A notifier that triggers when the latest revision that has all changes marked as
     * seen changes.
     *
     * @fontosdk
     */
    readonly lastSeenRevisionForDocumentIdChangedNotifier: Notifier;
    /**
     * @remarks
     * Determines which revision is the latest revision that has all changes marked as
     * seen.
     *
     * @fontosdk
     *
     * @param remoteDocumentId -
     *
     * @returns The identifier of the latest revision for which all changes have been marked as seen. Null
     * if there isn't one.
     */
    getLastSeenRevisionForRemoteDocumentId(remoteDocumentId: RemoteDocumentId): DocumentHistoryRevisionId | null;
    /**
     * @remarks
     * Configure milestones for Fonto Document History's publication mode.
     *
     * Milestones are dates with extra context that should help users recognize
     * certain events that happend (e.g. the release of a major version of the
     * publication).
     *
     * Milestones are rendered in various parts of Fonto Document History's
     * publication mode's UI, such as a milestone list to select the date
     * associated with the milestone.
     *
     * See
     * {@link fonto-documentation/docs/configure/document-history/document-history-milestones.xml | Document History Milestones}
     * for an example.
     *
     * @fontosdk
     */
    configureMilestones<T>({ Component, loadMilestones, }: {
        /**
         * @remarks
         * Component that renders a milestone.
         *
         * @fontosdk
         */
        Component: DocumentHistoryMilestoneContentComponent<T>;
        /**
         * @remarks
         * Callback that implements loading milestones and should return a `Promise`.
         * The callback can be called more than once and is called whenever the UI
         * needs to show milestones to the user.
         *
         * - Use the context parameters to load the appropriate milestones.
         * - A loading state is presented to the user while the returned `Promise`
         *   is pending.
         * - Thrown errors are handled and presented to the user as a generic error
         *   message with the option to retry loading.
         * - Milestones are validated and sorted by date after loading. Invalid
         *   milestones are hidden from the UI. Validation errors are logged to the
         *   console.
         *
         * @param remoteDocumentIds - Documents milestones are requested for.
         * @param productContext - The product from which Fonto Document History is opened and the user
         * can return to.
         *
         * @returns Promise that returns milestones when done loading.
         *
         * @fontosdk
         */
        loadMilestones(remoteDocumentIds: RemoteDocumentId[], productContext: 'editor' | 'review'): Promise<DocumentHistoryMilestone<T>[]>;
    }): void;
}
/**
 * @remarks
 * Please see {@link DocumentHistoryManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const documentHistoryManager: DocumentHistoryManager;
export default documentHistoryManager;
