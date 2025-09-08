import type { FC } from 'react';
import type { FdsColorName, FdsIconName, FdsOnClickCallback, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The background color of the default status component. Defaults to `text-color`.
     *
     * @fontosdk
     */
    backgroundColor?: FdsColorName;
    /**
     * @remarks
     * The color of text and icon in the default status component. Defaults to
     * `button-primary-color`.
     *
     * @fontosdk
     */
    foregroundColor?: FdsColorName;
    /**
     * @remarks
     * The operation to execute when clicked on the default status component. When no
     * clickOperation is set, a click will propagate to the component's parent. In case
     * of the outline, clicking the component will essentially click the outline view
     * item. This operation will get the hierarchyNodeId and contextNodeId passed in as
     * operationData when invoked.
     *
     * @fontosdk
     */
    clickOperation?: string;
    /**
     * @remarks
     * The label of the default status component. If unset, it defaults to the status
     * label. Note that the label should have a sensible length for an optimal user
     * experience. Use ~15 characters maximum. Consider using the tooltipContent for a
     * more thorough explanation of the status.
     *
     * @fontosdk
     */
    label?: string;
    /**
     * @remarks
     * The name of the icon used in the default status badge. Defaults to `null`, in
     * which case no icon is shown.
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * @remarks
     * The tooltip content to present when hovering over the default status component.
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @remarks
     * The one or two letters that should be shown for this status if the badge is shown
     * in a condensed state -- for example when the sidebar is closed, or when _not_ looking
     * at the node status drop down.
     *
     * It's recommended to keep this label as short as possible.
     *
     * @fontosdk
     */
    condensedLabel?: string;
};
/**
 * This component shows a badge with a label, optionally with a custom tooltip,
 * `clickOperation` and `backgroundColor`.
 *
 * It is the default implementation of the
 * node status badge visualization, as you'd see it in the Outline.
 *
 * See also {@link registerNodeStatus} and its examples that use
 * `options.StatusComponent` and `options.statusComponentProps`.
 * Whatever props your StatusComponent needs, you can supply to statusComponentProps.
 *
 * @fontosdk importable
 */
declare const DefaultStatusBadge: FC<Props>;
export default DefaultStatusBadge;
