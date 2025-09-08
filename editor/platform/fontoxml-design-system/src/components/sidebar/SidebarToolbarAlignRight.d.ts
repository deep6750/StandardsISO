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
 * An optional layout container which positions itself to the very right edge of
 * the parent {@link SidebarToolbar}. Generally used for positioning information
 * about the state of the content presented in the sidebar.
 *
 * This component should be the last child of {@link SidebarToolbar}.
 *
 * @see {@link fds-playground/sidebar}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SidebarToolbarAlignRight: FC<Props>;
export default SidebarToolbarAlignRight;
