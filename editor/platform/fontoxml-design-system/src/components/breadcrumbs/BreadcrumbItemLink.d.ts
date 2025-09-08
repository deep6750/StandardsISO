import type { FC } from 'react';
import type { FdsIsDisabled, FdsIsDropOpened, FdsIsLastItem, FdsLabelValue, FdsOnClickCallback, FdsOnRefCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     */
    label: FdsLabelValue;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsIsDropOpened}
     *
     * @fontosdk
     */
    isDropOpened?: FdsIsDropOpened;
    /**
     * {@inheritDoc ../../types#FdsIsLastItem}
     *
     * @fontosdk
     */
    isLastItem?: FdsIsLastItem;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick?: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
};
/**
 * @remarks
 * A (textual) link to be used as a breadcrumb item inside {@link Breadcrumbs |
 * Breadcrumbs#renderBreadcrumbItem}.
 *
 * @see {@link fds-playground/breadcrumbs}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const BreadcrumbItemLink: FC<Props>;
export default BreadcrumbItemLink;
