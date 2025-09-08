import type { FC } from 'react';
import type { FdsGridItemSize, FdsIsSelected, FdsItemWithId, FdsKey, FdsOnClickCallback, FdsOnDoubleClickCallback, FdsOnItemClickCallback, FdsOnItemDoubleClickCallback, FdsPaddingSize, FdsSelectedItem, FdsSpaceSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsItemWithId}
     *
     * @fontosdk
     */
    items: FdsItemWithId[];
    /**
     * {@inheritDoc ../../types#FdsGridItemSize}
     *
     * @fontosdk
     */
    itemSize?: FdsGridItemSize;
    /**
     * @remarks
     * The maximum amount of columns with {@link GridItem} components before the list
     * starts wrapping horizontally.
     *
     * @fontosdk
     */
    maxColumns?: number;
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
     * @remarks
     * A callback that is called for each item in the items array, which should return
     * an instance of {@link GridItem}.
     *
     * @fontosdk
     */
    renderItem: ({ key, isSelected, item, itemSize, onClick, onDoubleClick, }: {
        /**
         * @fontosdk
         */
        key: FdsKey;
        /**
         * @fontosdk
         */
        isSelected: FdsIsSelected;
        /**
         * @fontosdk
         */
        item: FdsItemWithId;
        /**
         * @fontosdk
         */
        itemSize: FdsGridItemSize;
        /**
         * @fontosdk
         */
        onClick: FdsOnClickCallback;
        /**
         * @fontosdk
         */
        onDoubleClick: FdsOnDoubleClickCallback;
    }) => JSX.Element;
    /**
     * {@inheritDoc ../../types#FdsSelectedItem}
     *
     * @fontosdk
     */
    selectedItem?: FdsSelectedItem;
    /**
     * {@inheritDoc ../../types#FdsSpaceSize}
     *
     * @fontosdk
     */
    spaceSize?: FdsSpaceSize;
};
/**
 * @remarks
 * A type of list that renders uniformly sized items horizontally, starts wrapping
 * when exceeding the horizontally available space. This component should render
 * {@link GridItem} components.
 *
 * When a large amount of {@link GridItem} components are being rendered and render
 * times and/or scrolling performance is poor, consider implementing a {@link
 * VirtualGrid} instead.
 *
 * @see {@link fds-playground/grid}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare let Grid: FC<Props>;
export default Grid;
