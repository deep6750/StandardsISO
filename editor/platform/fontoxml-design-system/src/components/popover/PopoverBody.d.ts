import type { FC, ReactNode } from 'react';
import type { FdsPaddingSize, FdsSpaceVerticalSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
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
};
/**
 * @remarks
 * An arbitrary container to render the {@link Popover} primary contents in. Should
 * be a direct child of {@link Popover}.
 *
 * @see {@link fds-playground/popover-anchor}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const PopoverBody: FC<Props>;
export default PopoverBody;
