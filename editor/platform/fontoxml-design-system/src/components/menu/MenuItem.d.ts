import type { AriaAttributes } from 'react';
import type { FdsColorName, FdsIconAfterName, FdsIconName, FdsIsDisabled, FdsIsHovered, FdsIsSelected, FdsKeyBindingLabel, FdsLabelValue, FdsOnClickCallback, FdsOnKeyDownCallback, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsOnRefCallback, FdsTooltipContent } from '../../types';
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
     * {@inheritDoc ../../types#FdsIconAfterName}
     *
     * @fontosdk
     */
    iconAfter?: FdsIconAfterName;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsIsHovered}
     *
     * @fontosdk
     */
    isHovered?: FdsIsHovered;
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
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * Visually renders the outer container of a menu item and standardizes things like
 * disabled, hovered and selected states while leaving the actual content
 * arbitrary.
 *
 * Should be rendered inside a {@link Menu} or {@link MenuGroup}.
 *
 * Keyboard behavior:
 *
 * - Enter: call the onClick prop when focused/hovered and isDisabled is false.
 *
 * @see {@link fds-playground/menu}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MenuItem: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default MenuItem;
