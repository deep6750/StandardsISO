import type { FC, ReactNode } from 'react';
import type { FdsPaddingSize, FdsSpaceSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * @fontosdk
     */
    spaceSize?: FdsSpaceSize;
};
/**
 * @remarks
 * An arbitrary {@link Inlay} container specific for use within a sidebar tab.
 * SidebarInlay is often used with a {@link Form} or any textual content as child.
 * Additionally it serves as a scroll container.
 *
 * @see {@link fds-playground/sidebar}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SidebarInlay: FC<Props>;
export default SidebarInlay;
