import type { FdsIconAfterName, FdsIconName, FdsIsDisabled, FdsIsSelected, FdsLabelValue, FdsOnClickCallback, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The human readable label displayed in the button.
     *
     * @fontosdk
     */
    buttonLabel?: FdsLabelValue;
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
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @remarks
     * The human readable label displayed as the value in the component.
     *
     * @fontosdk
     */
    valueLabel?: FdsLabelValue;
};
/**
 * @remarks
 * A button with an optional value presented after the button. This component is
 * generally used when complex/extensive input is required from another context
 * (like a {@link Form} inside a {@link Modal}), where the result can be displayed
 * in a summarizing label.
 *
 * Keyboard behavior:
 *
 * - Enter: call the onClick prop when the button is focused and isDisabled is
 *   false.
 *
 * @see {@link fds-playground/button-with-value}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ButtonWithValue: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default ButtonWithValue;
