import type { ReactElement } from 'react';
import type { FdsGridItemSize, FdsIdToScrollIntoView, FdsItemKeyToUseAsId, FdsItemWithId, FdsMaxHeight, FdsOnItemClickCallback, FdsOnItemDoubleClickCallback, FdsOnItemMouseEnterCallback, FdsOnResizeCallback, FdsPaddingSize, FdsRenderVirtualGridItemCallbackParameters, FdsScrollIntoViewDirection, FdsSpaceSize, FdsVirtualBufferFactor } from '../../types';
/**
 * @remarks
 * A callback that is called for each item in the items array which renders the item.
 *
 * @fontosdk
 */
declare type RenderVirtualGridItemCallback = (itemProps: FdsRenderVirtualGridItemCallbackParameters) => ReactElement;
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * An estimation of the average height of a row of {@link GridItem} components
     * returned from "renderItem". VirtualGrid will use this to determine the height of
     * the vertical scrollbar. When a row is measured, VirtualGrid will use the
     * measured height instead of the estimated height.
     *
     * @fontosdk
     */
    estimatedRowHeight: number;
    /**
     * {@inheritDoc ../../types#FdsIdToScrollIntoView}
     *
     * @fontosdk
     */
    idToScrollIntoView?: FdsIdToScrollIntoView;
    /**
     * {@inheritDoc ../../types#FdsItemKeyToUseAsId}
     *
     * @fontosdk
     */
    itemKeyToUseAsId?: FdsItemKeyToUseAsId;
    /**
     * {@inheritDoc ../../types#FdsItemWithId}
     *
     * @fontosdk
     */
    items: FdsItemWithId[];
    /**
     * @remarks
     * The size in which the VirtualGridItem components should render. The possible values are:
     *
     * - 'xs'
     * - 's'
     * - 'm'
     * - 'l'
     *
     * @fontosdk
     */
    itemSize?: FdsGridItemSize;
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
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * {@inheritDoc RenderVirtualGridItemCallback}
     *
     * @fontosdk
     */
    renderItem: RenderVirtualGridItemCallback;
    /**
     * {@inheritDoc ../../types#FdsScrollIntoViewDirection}
     *
     * @fontosdk
     */
    scrollIntoViewDirection?: FdsScrollIntoViewDirection;
    /**
     * {@inheritDoc ../../types#FdsSpaceSize}
     *
     * @fontosdk
     */
    spaceSize?: FdsSpaceSize;
    /**
     * {@inheritDoc ../../types#FdsVirtualBufferFactor}
     *
     * @fontosdk
     */
    virtualBufferFactor?: FdsVirtualBufferFactor;
    /**
     * {@inheritDoc ../../types#FdsOnResizeCallback}
     *
     * @fontosdk
     */
    onResize?: FdsOnResizeCallback;
};
/**
 * @remarks
 * A {@link VirtualList}, specifically made for rendering rows of {@link GridItem}
 * components. Only renders the rows that are visible within the "viewport" of the
 * grid. This behavior drastically increases the performance of a grid with a lot
 * of items (with high render costs). Optionally a "virtualBufferFactor" prop can
 * be set to increase the amount of items being rendered off-screen.
 *
 * Additionally, VirtualGrid supports scrolling items into view. By changing the
 * "idToScrollIntoView" prop, VirtualGrid will scroll the item with that id into
 * view.
 *
 * VirtualGrid renders a container that is stretched to the maximum available
 * height using flexbox. Make sure the parent of VirtualGrid is a {@link Flex}
 * component or is using the {@link flex} styling mixin.
 *
 * @see {@link fds-playground/virtual-grid}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const VirtualGrid: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default VirtualGrid;
