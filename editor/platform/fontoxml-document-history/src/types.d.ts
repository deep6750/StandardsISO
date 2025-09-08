import type { ComponentType } from 'react';
import type { FdsColorName, FdsIconName, FdsLabelValue } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
/**
 * @remarks
 * Modes for Fonto Document History to view changes in.
 *
 * - 'publication': {@link fonto-documentation/docs/configure/document-history/document-history-modes.xml#id-9f2ec003-95cc-4c9e-ad81-1cf06da8bf28 | publication mode} shows changes for the entire publication.
 * - 'single': {@link fonto-documentation/docs/configure/document-history/document-history-modes.xml#id-2aa3ade2-2c7c-4e9e-a58b-5fafda2e3c2f | single mode} shows changes for a single document.
 *
 * @fontosdk
 */
export declare type DocumentHistoryMode = 'publication' | 'single';
/**
 * @fontosdk
 */
export declare type DocumentHistoryRevisionId = string;
/**
 * @remarks
 * Scope configuration for Fonto Document History.
 *
 * @fontosdk importable
 */
export declare type DocumentHistoryScope = {
    /**
     * @remarks
     * Configuration for {@link fonto-documentation/docs/configure/document-history/document-history-modes.xml#id-9f2ec003-95cc-4c9e-ad81-1cf06da8bf28 | publication mode}.
     *
     * @fontosdk
     */
    publication?: {
        /**
         * @remarks
         * The initially selected date-time range to show changes for, with two possibilities:
         *
         * - Start date until end date.
         * - Start date until today, if the end date is omitted.
         *
         * If no preset date range is set, the range starts from the date of the
         * last visit to Fonto Document History's publication mode until now. If
         * no last visit date is known, the start date defaults to seven days
         * ago.
         *
         * Providing a preset date range prevents the milestone selector from
         * opening when Fonto Document History is entered. It can still be
         * opened manually.
         *
         * ## Recommended usage
         *
         * A preset date range can be useful when sending the publication out
         * for review. This will prevent users from being overwhelmed with a set
         * of changes that are irrelevant for them, as well as ensure that the
         * received feedback is made only on the selected changes.
         *
         * If you want the preselected date range to serve as a recommendation,
         * but not necessarily want to enforce it, you can make the preset date
         * range adjustable by setting `isAdjustable` to `true`. For concrete
         * feedback on only the changes made between a certain date range, it's
         * advisable to make the preset date range non-adjustable.
         *
         * Another option is `preventLeaving`. This may be useful when the
         * preselected date range is non-adjustable. It would be confusing if
         * users are able to go back to Fonto Editor and make changes, but not be
         * able to see these changes reflected in Fonto Document History when
         * they return.
         *
         * Use the following example in combination with the {@link fonto-documentation/docs/configure/learn-more-about/routes.xml#id-edb7ce0a-bfb7-4dde-c8f7-36f89d8b7b96 | #/editor/history route}.
         *
         * ```json
         * "documentHistory": {
         *		"publication": {
         *			"presetDateRange": {
         *				"start": "2022-06-06T00:00:00.000Z",
         *				"end": "2022-06-11T00:00:00.000",
         *				"isAdjustable": false
         *			}
         *		},
         *		"preventLeaving": true
         * }
         * ```
         *
         * However, if you want users to be able to make comments based on
         * changes in Fonto Document History, it's advisable to set
         * `preventLeaving` to `false` and to direct them to Fonto Review on the {@link fonto-documentation/docs/configure/learn-more-about/routes.xml#id-edb7ce0a-bfb7-4dde-c8f7-36f89d8b7b96 | #/review/history route}.
         *
         * ```json
         * "documentHistory": {
         *		"publication": {
         *			"presetDateRange": {
         *				"start": "2022-06-06T00:00:00.000Z",
         *				"end": "2022-06-11T00:00:00.000",
         *				"isAdjustable": false
         *			}
         *		},
         *		"preventLeaving": false
         * }
         * ```
         *
         * @fontosdk
         */
        presetDateRange?: {
            /**
             * @remarks
             * Timestamp of the start date in ISO 8601 format.
             *
             * @fontosdk
             */
            start: string;
            /**
             * @remarks
             * Timestamp of the end date in ISO 8601 format.
             *
             * Defaults to the current date time.
             *
             * @fontosdk
             */
            end?: string;
            /**
             * @remarks
             * Enables adjusting the preset date range if `true`. If `false`, the
             * preset date range can not be adjusted.
             *
             * Defaults to `true`.
             *
             * @fontosdk
             */
            isAdjustable?: boolean;
        };
    };
    /**
     * @remarks
     * Disables UI elements that allow the user to leave Fonto Document History and go
     * back to Fonto Editor or Fonto Review if set to `true`.
     *
     * Defaults to `false`.
     *
     * @fontosdk
     */
    preventLeaving?: boolean;
};
/**
 * @remarks
 * Configuration for Fonto Document History.
 *
 * @fontosdk importable
 */
export declare type DocumentHistoryConfiguration = {
    /**
     * @remarks
     * The mode Fonto Document History is started in if no mode is specified.
     *
     * @fontosdk
     */
    defaultMode?: DocumentHistoryMode;
    /**
     * @remarks
     * The functionality to mark a change as seen is enabled by default. This will
     * result in a button being visible in the change cards and the context menu when
     * right clicking a change, allowing the user to mark or unmark a change as seen.
     *
     * Set this value to `{ enabled: false }` to disable the default behavior. When
     * doing so, all changes in the selected time frame will be visible to the user at
     * all times.
     *
     * @fontosdk
     */
    markAsSeen?: DocumentHistoryMarkAsSeenConfiguration;
    /**
     * @remarks
     * Flag which determines whether or not the revision selector sidebar will
     * be shown when entering Document History. Defaults to true.
     *
     * It is recommended to set this option to false when supplying a
     * `initialFromRevisionId` from the CMS. Supplying that ID will close the
     * revisions sidebar by default, but will not hide it.
     *
     * @fontosdk
     */
    showRevisionsSidebar?: boolean;
};
/**
 * @fontosdk importable
 */
export declare type DocumentHistoryMarkAsSeenConfiguration = {
    /**
     * @remarks
     * Whether or not the mark as seen functionality is enabled.
     *
     * @fontosdk
     */
    enabled?: boolean;
    /**
     * @remarks
     * Whether or not mark as seen and edit here is enabled. Depends on the "enabled"
     * property, if the base mark as seen feature is disabled this will be disabled
     * too.
     *
     * @fontosdk
     */
    markAsSeenAndEditHereEnabled?: boolean;
};
/**
 * @remarks
 * Custom milestone for Fonto Document History's publication mode. Used for
 * things such as selecting date ranges, in which case the milestone is rendered
 * by a {@link DocumentHistoryMilestoneContentComponent}.
 *
 * @fontosdk importable
 */
export declare type DocumentHistoryMilestone<T = never> = {
    /**
     * @remarks
     * The date associated with the milestone. Functions as an identifier for
     * the milestone, such as for whether it is selected.
     *
     * @fontosdk
     */
    date: Date;
    /**
     * @remarks
     * Label description of the milestone. Should always be visible in the
     * configured {@link DocumentHistoryMilestoneContentComponent}.
     *
     * Used in various parts of the Fonto Document History UI to provide
     * additional context to the user.
     *
     * @fontosdk
     */
    label: FdsLabelValue;
    /**
     * @remarks
     * Any custom data to render in the milestone's content.
     *
     * @fontosdk
     */
    data?: T;
};
/**
 * @remarks
 * Custom component that renders the content of a milestone.
 *
 * Set the custom component via {@link documentHistoryManager.configureMilestones}.
 *
 * All properties set on {@link DocumentHistoryMilestone} are passed to the
 * component via props with the same name.
 *
 * @fontosdk importable
 */
export declare type DocumentHistoryMilestoneContentComponent<T = never> = ComponentType<DocumentHistoryMilestone<T> & {
    /**
     * @remarks
     * Context for rendering the component.
     *
     * Use the context to conditionally render content.
     *
     * @fontosdk
     */
    context: {
        /**
         * @remarks
         * The component can be rendered in various locations in the UI.
         * `containerName` describes by what UI element the component is
         * rendered.
         *
         * - 'card': the milestone is rendered inside a selectable card
         *   as part of a milestone list in the milestone selector.
         * - 'summary': the milestone is rendered as a standalone
         *   summary in a popover.
         *
         * @fontosdk
         */
        containerName: 'card' | 'summary';
    };
}>;
