import type { FC } from 'react';
import type { FdsPaddingSizeBottom, FdsUserSelect } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Should only be used, when there is only one button in the top of the sidebar.
     * When there is more than one button, use {@link SidebarToolbar} to contain the
     * buttons.
     *
     * @fontosdk
     */
    button?: JSX.Element;
    /**
     * @remarks
     * The subtitle will be shown under the title.
     *
     * @fontosdk
     */
    subtitle?: string;
    /**
     * @remarks
     * Add an title in the top left corner of the sidebar.
     *
     * @fontosdk
     */
    title: string;
    /**
     * {@inheritDoc ../../types#FdsUserSelect}
     *
     * @fontosdk
     */
    userSelect?: FdsUserSelect;
    /**
     * {@inheritDoc ../../types#FdsPaddingSizeBottom}
     *
     * @fontosdk
     */
    paddingSizeBottom?: FdsPaddingSizeBottom;
};
/**
 * @remarks
 * Serves as the header of the sidebar, rendering a {@link Heading} and an optional
 * {@link Icon} and/or {@link Button}. The content of this header should describe
 * the purpose of the sidebar in a summarized manner.
 *
 * This component should be the first child of the sidebar tab.
 *
 * @see {@link fds-playground/sidebar}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SidebarHeader: FC<Props>;
export default SidebarHeader;
