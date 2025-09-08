import type { FC, ReactNode } from 'react';
import type { FdsIconName, FdsIsDisabled, FdsIsSelected, FdsKeyBindingLabel, FdsLabelValue, FdsOnClickCallback, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsIsSelected}
     *
     * @fontosdk
     */
    isSelected?: FdsIsSelected;
    /**
     * {@inheritDoc ../../types#FdsKeyBindingLabel}
     *
     * @fontosdk
     */
    keyBindingLabel?: FdsKeyBindingLabel;
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     */
    label?: FdsLabelValue;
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
     * @remarks
     * A callback that is called at every render of this component. Expects a valid
     * React component instance of the desired drop and its contents to be returned.
     *
     * @fontosdk
     *
     * @returns Whatever you want to render as a drop, usually atleast a {@link Drop} with some content.
     */
    renderDrop: ({ closeOuterDrop, }: {
        /**
         * @remarks
         * Callback function which closes the outer drop.
         *
         * @fontosdk
         */
        closeOuterDrop: () => void;
    }) => ReactNode;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * A {@link MenuItem} variant which adds the ability to open and close a drop. This
 * component only standardizes the behavior of opening and closing the drop, the
 * actual contents can be specified using a render function.
 *
 * Closing the outer drop or the drop rendered for this menu item is done
 * automatically by any descendant {@link MenuItem} or {@link MenuItemWithDrop}. If
 * you render anything else inside the drop and want to close the outer drop or the
 * drop rendered for this menu item, use the provided closeOuterDrop callback
 * inside the "props" of this component's renderDrop.
 *
 * When providing an "onClick" property, the item will split itself in two parts: a
 * clickable part and a part used for opening the drop on hover. Both parts manage
 * their own hover state.
 *
 * Should be rendered inside a {@link Menu} or {@link MenuGroup}.
 *
 * @see {@link fds-playground/masthead}
 * @see {@link fds-playground/menu}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MenuItemWithDrop: FC<Props>;
export default MenuItemWithDrop;
