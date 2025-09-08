import type { FC } from 'react';
import type { FdsIsSelected, FdsItemWithId, FdsKey, FdsOnClickCallback, FdsOnDoubleClickCallback, FdsOnItemClickCallback, FdsOnItemDoubleClickCallback, FdsPaddingSize, FdsSelectedItem } from '../../types';
/**
 * @remarks
 * A callback that is called for each item in the items array, which should render
 * an instance of {@link ListItem}.
 *
 * @fontosdk
 */
declare type RenderItem = ({ key, isSelected, item, onClick, onDoubleClick, }: {
    /**
     * {@inheritDoc ../../types#FdsKey}
     *
     * @fontosdk
     */
    key: FdsKey;
    /**
     * {@inheritDoc ../../types#FdsIsSelected}
     *
     * @fontosdk
     */
    isSelected: FdsIsSelected;
    /**
     * {@inheritDoc ../../types#FdsItemWithId}
     *
     * @fontosdk
     */
    item: FdsItemWithId;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnDoubleClickCallback}
     *
     * @fontosdk
     */
    onDoubleClick: FdsOnDoubleClickCallback;
}) => JSX.Element;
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
     * {@inheritDoc ../../types#RenderItem}
     *
     * @fontosdk
     */
    renderItem: RenderItem;
    /**
     * {@inheritDoc ../../types#FdsSelectedItem}
     *
     * @fontosdk
     */
    selectedItem?: FdsSelectedItem;
};
/**
 * @remarks
 * A default list that renders items vertically. This component should render
 * {@link ListItem} components.
 *
 * When a large amount of {@link ListItem} components are being rendered and render
 * times and/or scrolling performance is poor, consider implementing a {@link
 * VirtualList} instead.
 *
 * @see {@link fds-playground/list}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const List: FC<Props>;
export default List;
