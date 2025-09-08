import type { FC } from 'react';
import type { FdsIsDisabled, FdsIsDropOpened, FdsIsFirstItem, FdsIsLastItem, FdsIsSelected, FdsLabelValue, FdsOnClickCallback, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsOnRefCallback, FdsToggleDrop } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Whether or not this item should render a separate toggle {@link Drop} button.
     *
     * @fontosdk
     */
    hasDrop?: boolean;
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
     * {@inheritDoc ../../types#FdsIsFirstItem}
     *
     * @fontosdk
     */
    isFirstItem?: FdsIsFirstItem;
    /**
     * {@inheritDoc ../../types#FdsIsLastItem}
     *
     * @fontosdk
     */
    isLastItem?: FdsIsLastItem;
    /**
     * {@inheritDoc ../../types#FdsIsSelected}
     *
     * @fontosdk
     */
    isSelected?: FdsIsSelected;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick?: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnMouseEnterCallback}
     *
     * @fontosdk
     */
    onMouseEnter?: FdsOnMouseEnterCallback;
    /**
     * {@inheritDoc ../../types#FdsOnMouseLeaveCallback}
     *
     * @fontosdk
     */
    onMouseLeave?: FdsOnMouseLeaveCallback;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsToggleDrop}
     *
     * @fontosdk
     */
    toggleDrop?: FdsToggleDrop;
};
/**
 * @remarks
 * A button to be used as a breadcrumb item inside {@link Breadcrumbs |
 * Breadcrumbs#renderBreadcrumbItem}.
 *
 * @see {@link fds-playground/breadcrumbs}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const BreadcrumbItemButton: FC<Props>;
export default BreadcrumbItemButton;
