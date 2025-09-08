import type { FC } from 'react';
import type { DocumentsHierarchy, HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { XPathTest } from 'fontoxml-selectors/src/types';
/**
 * @fontosdk
 */
declare type PropsNodeItem = {
    /**
     * The ID of the DOM node corresponding to the clicked item.
     *
     * @fontosdk
     */
    contextNodeId: NodeId | null;
    /**
     * The ID of the documents hierarchy node corresponding to the clicked item.
     *
     * @fontosdk
     */
    hierarchyNodeId: HierarchyNodeId;
};
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Determines which checkboxes are checked. Whether the checkboxes are visible is
     * determined by showCheckboxSelector.
     *
     * @fontosdk
     */
    checkedItems?: {
        /**
         * @remarks
         * The node ID of the node that represent the outline item. When the
         * outline item is a document, this ID should be the ID of the document
         * node. This property is not set when the document is not loaded.
         *
         * @fontosdk
         */
        contextNodeId?: string;
        /**
         * @remarks
         * The ID of the hierarchy node this item relates to.
         *
         * @fontosdk
         */
        hierarchyNodeId: string;
    }[];
    /**
     * @remarks
     * Determines which checkboxes are indeterminate checked. Whether the checkboxes
     * are visible is determined by showCheckboxSelector.
     *
     * @fontosdk
     */
    indeterminateItems?: {
        /**
         * @remarks
         * The node ID of the node that represent the outline item. When the
         * outline item is a document, this ID should be the ID of the document
         * node. This property is not set when the document is not loaded.
         *
         * @fontosdk
         */
        contextNodeId?: string;
        /**
         * @remarks
         * The ID of the hierarchy node this item relates to.
         *
         * @fontosdk
         */
        hierarchyNodeId: string;
    }[];
    /**
     * @remarks
     * An identifier used for disambiguating structure view instances. When
     * provided this component's state will only be shared with other instances
     * that share this identifier.
     *
     * @fontosdk
     */
    instanceId?: string;
    /**
     * @remarks
     * A callback that is called when a checkbox is clicked. Whether the checkboxes are
     * visible is determined by showCheckboxSelector.
     *
     * @fontosdk
     *
     * @param item - The item on which the checkbox was clicked.
     */
    onItemCheckboxClick?(item: {
        /**
         * @fontosdk
         */
        node: PropsNodeItem;
    }): void;
    /**
     * @remarks
     * A callback that is called when an item is clicked.
     *
     * @fontosdk
     *
     * @param item - The item which was clicked on.
     */
    onItemClick?(item: PropsNodeItem): void;
    /**
     * @remarks
     * The ID of a node determining the selected item. If provided, the item
     * corresponding to the closest ancestor of this node will appear selected,
     * provided it also matches the given selectedHierarchyNodeId.
     *
     * @fontosdk
     */
    selectedContextNodeId?: NodeId;
    /**
     * @remarks
     * The ID of the documents hierarchy node determining the selected item.
     *
     * @fontosdk
     */
    selectedHierarchyNodeId?: HierarchyNodeId;
    /**
     * @remarks
     * Whether to show checkboxes after each item and which of those should be shown or
     * not. This will be based on both the contextNode and the sourceNode (if there is
     * one). For at least one of them `true` needs to be returned else the checkbox
     * will be hidden. In the case of JIT loading a document could not be loaded, which
     * means only the sourceNode will be available to determine whether the checkbox is
     * shown. If you want to show all checkboxes use "true()". Example: The following
     * selector will give all items that are a document a checkbox, also when they are
     * not loaded because of JIT loading:
     * `self::topic[not(parent::*)] or self::topicref`.",
     *
     * Also implement onItemCheckboxClick, checkedItems and optionally
     * indeterminateItems.
     *
     * @fontosdk
     */
    showCheckboxSelector?: XPathTest;
    /**
     * @remarks
     * Whether to show the node status badges on items. Defaults to false.
     *
     * @fontosdk
     */
    showNodeStatus?: boolean;
    /**
     * @remarks
     * Whether to show the operations menu for each item. This should probably only be
     * used in the actual Outline sidebar.
     *
     * @fontosdk
     */
    showOperationsMenu?: boolean;
    /**
     * @remarks
     * Whether to show the remote document state icons on items. Defaults to false.
     *
     * @fontosdk
     */
    showRemoteDocumentState?: boolean;
};
/**
 * @remarks
 * Displays the Outline for the currently loaded documents, as configured
 * using {@link configureAsStructureViewItem}.
 *
 * This allows the Outline to be embedded in custom UI, for example to allow
 * navigation and selection from the set of documents loaded in the editor.
 *
 * @fontosdk importable
 */
declare const StructureView: FC<Props>;
export default StructureView;
