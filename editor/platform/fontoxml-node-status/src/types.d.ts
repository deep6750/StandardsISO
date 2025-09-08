import type { ComponentType } from 'react';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type DefaultStatusBadge from './DefaultStatusBadge';
/**
 * @remarks
 * Object with the node status options.
 *
 * Usage examples can be seen on the {@link registerNodeStatus} API.
 *
 * @fontosdk importable
 */
export declare type NodeStatusOptions<StatusComponent extends ComponentType = typeof DefaultStatusBadge> = {
    /**
     * @remarks
     * The component representing the node status. If unset, Fonto uses the default
     * component {@link DefaultStatusBadge}.
     *
     * @fontosdk
     */
    component?: StatusComponent;
    /**
     * @remarks
     * The props that we pass into the given `component`, which is a {@link
     * DefaultStatusBadge} if no other component is configured.
     * So for more details on what componentProps you can specify by default,
     * see the {@link DefaultStatusBadge} props.
     *
     * @fontosdk
     */
    componentProps?: StatusComponent extends ComponentType<infer Props> ? Omit<Props, 'contextNodeId' | 'hierarchyNodeId' | 'isCondensed'> : {
        /**
         * @fontosdk
         */
        [key: string]: never;
    };
    /**
     * @remarks
     * Which group this status belongs to. This is used to group statuses in the filter
     * UI.
     *
     * @fontosdk
     */
    groupName?: string;
    /**
     * @remarks
     * Whether to hide this status from the filter UI.
     *
     * @fontosdk
     */
    hideInFilter?: boolean;
};
