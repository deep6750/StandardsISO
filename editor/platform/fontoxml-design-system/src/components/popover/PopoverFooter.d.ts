import type { FC, ReactNode } from 'react';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
};
/**
 * @remarks
 * An arbitrary container to render the {@link Popover} footer contents in. Should
 * be a direct child of {@link Popover}.
 *
 * When a single child is present, PopoverFooter positions the child to the very
 * right side (useful when having a single submit button). When multiple children
 * are present, the children are positioned on each end of the container.
 *
 * @see {@link fds-playground/popover-anchor}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const PopoverFooter: FC<Props>;
export default PopoverFooter;
