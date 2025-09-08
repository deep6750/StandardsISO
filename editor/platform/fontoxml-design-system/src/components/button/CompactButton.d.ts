import type { FdsHasKeyboardBehavior, FdsIconAfterName, FdsIconName, FdsIsDisabled, FdsIsSelected, FdsLabelValue, FdsOnClickCallback, FdsOnRefCallback, FdsTooltipContent } from '../../types';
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
    onClick: FdsOnClickCallback;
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
     * Allows you to override the background and border color from its default values.
     *
     * Defaults to 'default'.
     *
     * @fontosdk
     */
    type?: 'default' | 'transparent';
};
/**
 * @remarks
 * Creates a compact button with an optional {@link Label} and {@link Icon} before
 * and/or after.
 *
 * This is always a "default" Button and therefor can't be used inside the
 * Masthead. It is intended, and used by Fonto, as the button inside the structure
 * view but might have more use cases beyond that.
 *
 * Keyboard behavior:
 *
 * - Enter: call the onClick prop when focused, isDisabled is false and
 *   hasKeyboardBehavior is true.
 *
 * @see {@link fds-playground/compact-button}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const CompactButton: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default CompactButton;
