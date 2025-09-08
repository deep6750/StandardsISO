import type { FC, ReactNode } from 'react';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * @remarks
     * The heading to be rendered above the group.
     *
     * @fontosdk
     */
    heading?: ReactNode;
    /**
     * @remarks
     * Whether or not to render a horizontal separation line after all of the children
     * of this menu group.
     *
     * @fontosdk
     */
    renderHorizontalSeparationLine?: boolean;
};
/**
 * @remarks
 * Visually groups {@link MenuItem} and/or {@link MenuItemWithDrop} components.
 * Optionally a heading can be added to further designate the group.
 *
 * MenuGroup should be used inside of a {@link Menu}. For every MenuGroup but the
 * last one in a {@link Menu}, a {@link HorizontalSeparationLine} is rendered
 * underneath.
 *
 * @see {@link fds-playground/menu}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MenuGroup: FC<Props>;
export default MenuGroup;
