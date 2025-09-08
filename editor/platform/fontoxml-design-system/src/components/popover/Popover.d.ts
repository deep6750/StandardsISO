import type { AriaAttributes, AriaRole, FC, ReactNode } from 'react';
import type { FdsMaxHeight, FdsMaxWidth, FdsMinHeight, FdsMinWidth, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsOnRefCallback, FdsWidth } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsMaxWidth}
     *
     * @fontosdk
     */
    maxWidth?: FdsMaxWidth;
    /**
     * {@inheritDoc ../../types#FdsMinWidth}
     *
     * @fontosdk
     */
    minWidth?: FdsMinWidth;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsWidth}
     *
     * @fontosdk
     */
    width?: FdsWidth;
};
/**
 * @remarks
 * An overlay positioned next to a clicked element, generally used to display a
 * secondary piece of information which doesn't fit within a tooltip. The easiest
 * way to trigger a popover from a clicked component is using a {@link
 * PopoverAnchor}.
 *
 * @see {@link fds-playground/popover-anchor}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Popover: FC<Props>;
export default Popover;
