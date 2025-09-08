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
 * A layout container used to present buttons and/or information which directly
 * corresponds to the content presented in the sidebar tab.
 *
 * Should contain {@link SidebarToolbarButtons} and/or {@link
 * SidebarToolbarAlignRight} as direct children.
 *
 * @see {@link fds-playground/sidebar}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SidebarToolbar: FC<Props>;
export default SidebarToolbar;
