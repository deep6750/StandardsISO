import type { FC, ReactNode } from 'react';
import type { FdsFlexValue, FdsMaxHeight, FdsOnRefCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsMaxHeight}
     *
     * @fontosdk
     */
    maxHeight?: FdsMaxHeight;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
};
/**
 * @remarks
 * A type of list component generally used within a navigational context.
 *
 * Expects {@link MenuItem}, {@link MenuItemWithDrop} and/or {@link MenuGroup}
 * components as direct children.
 *
 * Menu handles the hovered state of its child menu items and automatically renders
 * separation lines between {@link MenuGroup} components.
 *
 * @see {@link fds-playground/menu}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Menu: FC<Props>;
export default Menu;
