import type { FC, ReactNode } from 'react';
import type { FdsCursor, FdsIsDisabled, FdsIsSelected, FdsOnClickCallback, FdsOnDoubleClickCallback, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsCursor}
     *
     * @fontosdk
     */
    cursor?: FdsCursor;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsIsSelected}
     *
     * @fontosdk
     */
    isSelected?: FdsIsSelected;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick?: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnDoubleClickCallback}
     *
     * @fontosdk
     */
    onDoubleClick?: FdsOnDoubleClickCallback;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * A type of list item that's rendered vertically and always uses the full
 * available width. Should generally be rendered by either a {@link List} or {@link
 * VirtualList} component.
 *
 * @see {@link fds-playground/list}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ListItem: FC<Props>;
export default ListItem;
