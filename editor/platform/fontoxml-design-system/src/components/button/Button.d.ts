import type { AriaAttributes, AriaRole, CSSProperties, ReactNode } from 'react';
import type { FdsDisableBorderRadiusOnSide, FdsHasKeyboardBehavior, FdsIconAfterName, FdsIconName, FdsIsDisabled, FdsIsFocused, FdsIsFullWidth, FdsIsHighlighted, FdsIsHovered, FdsIsRounded, FdsIsSelected, FdsLabelValue, FdsOnClickCallback, FdsOnKeyDownCallback, FdsOnRefCallback, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsHasKeyboardBehavior}
     *
     * @fontosdk
     */
    hasKeyboardBehavior?: FdsHasKeyboardBehavior;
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
     * @remarks
     * Whether or not the button should rendered without borders.
     *
     * @fontosdk
     */
    isBorderless?: boolean;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsIsFullWidth}
     *
     * @fontosdk
     */
    isFullWidth?: FdsIsFullWidth;
    /**
     * {@inheritDoc ../../types#FdsIsHighlighted}
     *
     * @fontosdk
     */
    isHighlighted?: FdsIsHighlighted;
    /**
     * {@inheritDoc ../../types#FdsIsRounded}
     *
     * @fontosdk
     */
    isRounded?: FdsIsRounded;
    /**
     * {@inheritDoc ../../types#FdsIsSelected}
     *
     * @fontosdk
     */
    isSelected?: FdsIsSelected;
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
    /**
     * @remarks
     * Allows you to override the background and border color from its default values. Default
     * values are based on the context where the button is used (e.g.: masthead, masthead tab
     * buttons, toolbar).
     *
     * Defaults to null, which is then interpreted based on the context.
     *
     * Please visit the Button playground example for visual examples for each type in each context.
     *
     * @fontosdk
     */
    type?: 'default' | 'error' | 'primary' | 'transparent' | 'warning';
};
/**
 * @remarks
 * Creates a button with an optional {@link Label} and {@link Icon} before and/or
 * after. Button supports multiple "types" which alters the visual representation
 * of the button.
 *
 * Keyboard behavior:
 *
 * - Enter: call the onClick prop when focused, isDisabled is false and
 *   hasKeyboardBehavior is true.
 *
 * @see {@link fds-playground/button}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Button: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default Button;
