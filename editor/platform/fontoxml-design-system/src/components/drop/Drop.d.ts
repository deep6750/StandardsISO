import type { ReactNode } from 'react';
import type { ApplyCssRule, FdsMaxWidth, FdsMinWidth, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsOnRefCallback, FdsWidth } from '../../types';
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
     * {@inheritDoc ../../types#FdsOnMouseEnterCallback}
     *
     * @fontosdk
     */
    onMouseEnter?: FdsOnMouseEnterCallback;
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
     * {@inheritDoc ../../types#FdsWidth}
     *
     * @fontosdk
     */
    width?: FdsWidth;
};
/**
 * @remarks
 * An arbitrary container for a drop. This component is generally used in one of
 * the utility components which allow you to specify a "renderDrop" prop (e.g.
 * {@link DropButton} or {@link MenuItemWithDrop}). It's possible to specify the
 * maxWidth, minWidth and width of this component. When used inside of a positioner
 * component, Drop sets the minWidth to the width of the reference element/point
 * (the element which the positioner component is positioning next to) when
 * positioning above or below this element.
 *
 * @see {@link fds-playground/drop-button}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Drop: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default Drop;
