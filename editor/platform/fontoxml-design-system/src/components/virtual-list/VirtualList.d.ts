import type { FdsHasKeyboardBehavior, FdsIdToScrollIntoView, FdsItemKeyToUseAsId, FdsItemWithId, FdsMaxHeight, FdsOnItemClickCallback, FdsOnItemDoubleClickCallback, FdsOnRefCallback, FdsOnResizeCallback, FdsPaddingSize, FdsRenderVirtualListItemCallbackParameters, FdsScrollIntoViewDirection, FdsSpaceVerticalSize, FdsVirtualBufferFactor } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Whether or not the items have a mount/unmount animation. When set to true and
     * changing the "items" prop, it will merge in the next set of items and set
     * additional properties on each item at specified times:
     *
     * - item.isAdded: set when the item has been added.
     * - item.isRemoved: set when the item has been removed.
     * - item.isMoved: set when the position of the item in the array has been moved.
     *
     * Additionally an "onItemIsRemoved" callback property is passed to the
     * "renderItem" prop. This callback should be called when the unmount animation is
     * done. This will result in the item being completely removed from the set of
     * items in the state and eventually the DOM.
     *
     * @fontosdk
     */
    animate?: boolean;
    /**
     * @remarks
     * An estimation of the average height of the elements/components returned from
     * "renderItem". VirtualList will use this to determine the height of the vertical
     * scrollbar and to more accurately scroll items into view. When an item is
     * measured, VirtualList will use the measured height instead of the estimated
     * height. To ensure your items are measured by VirtualList, use the onRef callback
     * provided by "renderItem". If your items change height dynamically, make sure to
     * call the measureItem callback provided by "renderItem". See the "renderItem"
     * docs below for more info.
     *
     * @fontosdk
     */
    estimatedItemHeight: number;
    /**
     * {@inheritDoc ../../types#FdsHasKeyboardBehavior}
     *
     * @fontosdk
     */
    hasKeyboardBehavior?: FdsHasKeyboardBehavior;
    /**
     * {@inheritDoc ../../types#FdsIdToScrollIntoView}
     *
     * @fontosdk
     */
    idToScrollIntoView?: FdsIdToScrollIntoView;
    /**
     * @remarks
     * Callback function used to specify whether an item has been changed. Is called
     * from several points in VirtualList to determine when to update the state.
     *
     * Defaults to a referential compare of the new and old item.
     *
     * @fontosdk
     *
     * @param newItem - The item from the current render.
     * @param oldItem - The item from the previous render.
     *
     * @returns Whether or not the item is changed.
     */
    isItemChanged?: (newItem: any, oldItem: any) => boolean;
    /**
     * {@inheritDoc ../../types#FdsItemKeyToUseAsId}
     *
     * @fontosdk
     */
    itemKeyToUseAsId?: FdsItemKeyToUseAsId;
    /**
     * @remarks
     * An arbitrary set of items, each item should at least include the property set as
     * "itemKeyToUseAsId".
     *
     * @fontosdk
     */
    items: FdsItemWithId[];
    /**
     * @remarks
     * The minimum width of the items container. If this exceeds the width of the
     * scroll container VirtualList introduces, a horizontal scrollbar will be shown.
     *
     * @fontosdk
     */
    itemsMinWidth?: number;
    /**
     * {@inheritDoc ../../types#FdsMaxHeight}
     *
     * @fontosdk
     */
    maxHeight?: FdsMaxHeight;
    /**
     * {@inheritDoc ../../types#FdsOnItemClickCallback}
     *
     * @fontosdk
     */
    onItemClick?: FdsOnItemClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnItemDoubleClickCallback}
     *
     * @fontosdk
     */
    onItemDoubleClick?: FdsOnItemDoubleClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnResizeCallback}
     *
     * @fontosdk
     */
    onResize?: FdsOnResizeCallback;
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * @remarks
     * A callback that is called for each item in the items array which renders the
     * item.
     *
     * @fontosdk
     *
     * @param parameters                 -
     *
     * @returns
     */
    renderItem: ({ key, isHovered, item, measureItem, onClick, onDoubleClick, onItemIsRemoved, }: FdsRenderVirtualListItemCallbackParameters) => JSX.Element;
    /**
     * {@inheritDoc ../../types#FdsScrollIntoViewDirection}
     *
     * @fontosdk
     */
    scrollIntoViewDirection?: FdsScrollIntoViewDirection;
    /**
     * {@inheritDoc ../../types#FdsSpaceVerticalSize}
     *
     * @fontosdk
     */
    spaceVerticalSize?: FdsSpaceVerticalSize;
    /**
     * {@inheritDoc ../../types#FdsVirtualBufferFactor}
     *
     * @fontosdk
     */
    virtualBufferFactor?: FdsVirtualBufferFactor;
};
/**
 * @remarks
 * A virtualized list of arbitrary items (set using the renderItem prop), which
 * only renders the items that are visible within the "viewport" of the list. This
 * behavior drastically increases the performance of a list with a lot of items
 * (with high render costs). Optionally a "virtualBufferFactor" prop can be set to
 * increase the amount of items being rendered off-screen.
 *
 * Additionally, VirtualList supports scrolling items into view. By changing the
 * "idToScrollIntoView" prop, VirtualList will scroll the item with that id into
 * view.
 *
 * Make sure to implement the onRef callback and call the measureItem callback when
 * needed to allow VirtualList to accurately scroll to items. Both are provided as
 * parameters to renderItem. See the renderItem API docs below for more info.
 *
 * VirtualList renders a container that is stretched to the maximum available
 * height using flexbox. Make sure the parent of VirtualList is a {@link Flex}
 * component or is using the {@link flex} styling mixin.
 *
 * @see {@link fds-playground/virtual-list}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const VirtualList: import("react").ComponentType<Props>;
export default VirtualList;
