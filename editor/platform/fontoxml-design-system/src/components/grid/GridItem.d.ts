import type { FC, ReactNode } from 'react';
import type { FdsCursor, FdsGridItemSize, FdsIsDisabled, FdsIsSelected, FdsOnClickCallback, FdsOnDoubleClickCallback, FdsTooltipContent } from '../../types';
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
     * {@inheritDoc ../../types#FdsGridItemSize}
     *
     * @fontosdk
     */
    size?: FdsGridItemSize;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @remarks
     * The type of GridItem to render.
     *
     * - 'default' The grid items will have default styling
     * - 'unicode-symbol' Should be used if the grid item is filled with an {@link
     *   UnicodeSymbol}
     *
     * @fontosdk
     */
    type?: 'default' | 'hidden' | 'unicode-symbol';
};
/**
 * @remarks
 * A type of list item that's rendered in a uniformly sized matter. Should
 * generally be rendered by either a {@link Grid} or {@link VirtualGrid} component.
 *
 * @see {@link fds-playground/grid}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const GridItem: FC<Props>;
export default GridItem;
