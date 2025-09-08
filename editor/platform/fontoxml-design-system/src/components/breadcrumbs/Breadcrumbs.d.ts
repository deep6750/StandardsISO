import type { FC } from 'react';
import type { FdsBreadcrumbItem, FdsIsDisabled, FdsRenderBreadcrumbItemCallback, FdsRenderTruncatedBreadcrumbMenuItemCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * @remarks
     * An array of item objects to render as breadcrumbs. Each item is passed to the
     * renderBreadcrumbItem() prop.
     *
     * @fontosdk
     */
    items: FdsBreadcrumbItem[];
    /**
     * {@inheritDoc FdsRenderBreadcrumbItemCallback}
     *
     * @fontosdk
     */
    renderBreadcrumbItem: FdsRenderBreadcrumbItemCallback;
    /**
     * {@inheritDoc FdsRenderTruncatedBreadcrumbMenuItemCallback}
     *
     * @fontosdk
     */
    renderTruncatedBreadcrumbMenuItem?: FdsRenderTruncatedBreadcrumbMenuItemCallback;
};
/**
 * @remarks
 * Creates a horizontal 'trail of breadcrumb' buttons or links based on the given
 * items and the implementation of renderBreadcrumbItem.
 *
 * Items on the left are truncated automatically if there is not enough available
 * (horizontal) space.
 *
 * Note: implementing the 'renderTruncatedBreadcrumbMenuItem' prop changes the
 * behavior of this component. Check its API docs for more detailed information and
 * go to the playground example to see it in action.
 *
 * @see {@link fds-playground/breadcrumbs}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Breadcrumbs: FC<Props>;
export default Breadcrumbs;
