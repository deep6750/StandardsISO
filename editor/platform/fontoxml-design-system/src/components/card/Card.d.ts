import type { FC, ReactNode } from 'react';
import type { FdsIsHighlighted, FdsIsMuted, FdsIsSelected, FdsOnClickCallback, FdsOnDoubleClickCallback, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsOnRefCallback, FdsPaddingSize, FdsSpaceVerticalSize, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsIsHighlighted}
     *
     * @fontosdk
     */
    isHighlighted?: FdsIsHighlighted;
    /**
     * {@inheritDoc ../../types#FdsIsMuted}
     *
     * @fontosdk
     */
    isMuted?: FdsIsMuted;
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
     * {@inheritDoc ../../types#FdsOnMouseLeaveCallback}
     *
     * @fontosdk
     */
    onMouseLeave?: FdsOnMouseLeaveCallback;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * {@inheritDoc ../../types#FdsSpaceVerticalSize}
     *
     * @fontosdk
     */
    spaceVerticalSize?: FdsSpaceVerticalSize;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * Used to represents a piece of data, part of a bigger collection. The content of
 * a card is completely arbitrary, it depends very much upon the data you want to
 * visualize as a Card. Card itself only standardizes the outer container,
 * including selected and highlighted states.
 *
 * @see {@link fds-playground/card}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Card: FC<Props>;
export default Card;
