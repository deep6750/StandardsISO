import type { ComponentType } from 'react';
import DefaultStatusBadge from 'fontoxml-node-status/src/DefaultStatusBadge';
import type { NodeStatusOptions } from 'fontoxml-node-status/src/types';
/**
 * Registers a node status component.
 *
 * @remarks
 *
 * Use the {@link CvkStatusQuery | statusQuery} CVK option to match certain
 * statuses with a node.
 *
 * See below for several examples of using this API, including one using the
 * {@link CvkStatusQuery | statusQuery} CVK option.
 *
 * Use this API in an `install.js` file.
 *
 * ### Using the default component
 *
 * Usage guidelines:
 * - Use icons that are relevant to the content type so that users can quickly identify them. Icons communicate messages at a glance. They draw the attention of a user to important information.
 * - Keep the node status label short, clear and concise for easy scanning. Refer back to {@link fonto-documentation/docs/get-started/core-user-experience-values.xml | Fonto's core user experience values} for more guidance on how to configure meaningful labels.
 * - If you have multiple node statuses, configure them in order of priority (e.g. the first configured node should be the most relevant). The priority will be maintained across the UI.
 *
 * ```javascript
 * // The simplest option is to only specify a label to use with a certain ID.
 * registerNodeStatus('needs-review', 'Review');
 *
 * // Or you can customize the default status badge component with some props:
 * registerNodeStatus('needs-review', 'Review', {
 *     componentProps: {
 *         label: 'Review',
 *         condensedLabel: 'R',
 *         icon: 'gem',
 *         backgroundColor: 'state-message-error-color',
 *         foregroundColor: 'text-color',
 *         clickOperation: 'scroll-node-into-view',
 *         tooltipContent: 'This document needs review.'
 *     }
 * });
 * ```
 *
 * ### Combining with the statusQuery CVK option
 *
 * A powerful option is to register one (or more) node statuses for use with the
 * CVK's {@link CvkStatusQuery | statusQuery} option.
 *
 * As an example, we first register two node statuses in a `install.js` file:
 *
 * ```javascript
 * registerNodeStatus('needs-review', 'Review');
 *
 * registerNodeStatus('topic-status', 'Topic status');
 * ```
 *
 * Then, in a `configureSxModule.js` file, we configure the node statuses for
 * elements matching a selector. The {@link CvkStatusQuery | statusQuery}
 * returns the ID(s) for the node statuses we want to show:
 *
 * ```javascript
 * // This node can have multiple statuses. Therefore, it's statusQuery can return a sequence with multiple strings:
 * configureProperties(sxModule, 'self::topic', {
 *     statusQuery: `
 *         (
 *             if (title = "review") then "needs-review" else (),
 *             if (name(.) = "topic") then "topic-status" else ()
 *         )`
 * });
 * ```
 *
 * Note that the `contextNodeId` and `hierarchyNodeId` properties are injected into
 * the (default or custom) component automatically when it is rendered by Fonto.
 * For the rest of the properties, you need to set a default value in the component
 * default properties, or pass a value for them through the component properties.
 * See an example of its usage:
 *
 * ```javascript
 * registerNodeStatus( 'needs-review', 'Review', {
 *     component: DefaultStatusBadge,
 *     componentProps: {
 *         // Note: specify backgroundColor or clickOperation is not necessary.
 *         label: 'Default status badge',
 *         tooltipContent: 'Default status badge component'
 *     }
 * });
 * ```
 *
 * ### Using a custom component
 *
 * If you create and then specify a custom component with the component option, you
 * can pass it any props you want using the `componentProps`. The `contextNodeId`
 * and `hierarchyNodeId` are automatically injected for you as well.
 *
 * Usage guidelines:
 * - Do not use color alone to convey meaning. When possible, incorporate labels and icons to make your content clear to all users.
 * - Icons should be visible at all times. A user able to scan the icon will have a quicker visual search.
 * - For more information on how to support your user experience refer to {@link fonto-documentation/docs/get-started/core-user-experience-values.xml | Fonto's core user experience values}.
 *
 * ```javascript
 * registerNodeStatus( 'needs-review', 'Review', {
 *     component: MyCustomStatusBadge,
 *     componentProps: {
 *         myCustomProp: true,
 *         myOtherCustomProp: 42
 *     }
 * });
 * ```
 *
 * ### Grouping statuses
 *
 * The filter UI displays all statuses so that a user can filter hierarchy nodes to
 * only show the ones with a given status.
 *
 * Statuses in this filter can be grouped using a `groupName` parameter:
 *
 * ```javascript
 * registerNodeStatus( 'needs-review', 'Review', {
 *     component: DefaultStatusBadge,
 *     groupName: 'Worklow'
 * });
 * ```
 *
 * ### Hiding statuses from the filter UI
 *
 * If a status is just used to visualize some aspect of a document, but users are
 * not expected to filter on them, the `hideInFilter` option can be used to hide
 * the status from the filter.
 *
 * ```javascript
 * registerNodeStatus( 'needs-review', 'Review', {
 *     component: DefaultStatusBadge,
 *     hideInFilter: true
 * });
 * ```
 *
 * @fontosdk importable
 *
 * @param id      - The identifier of the status.
 * @param label   - The display label of the node status.
 * @param options - The node status options.
 */
export default function registerNodeStatus<StatusComponent extends ComponentType = typeof DefaultStatusBadge>(id: string, label: string, options?: NodeStatusOptions<StatusComponent>): void;
