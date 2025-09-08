import type { FdsDecimalSeparator, FdsIsDisabled, FdsName, FdsNumberOfDecimals, FdsNumberValue, FdsOnChangeCallback, FdsPlaceholder, FdsTooltipContent, FdsValidateCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsDecimalSeparator}
     *
     * @fontosdk
     */
    decimalSeparator?: FdsDecimalSeparator;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsName}
     *
     * @fontosdk
     */
    name?: FdsName;
    /**
     * {@inheritDoc ../../types#FdsNumberOfDecimals}
     *
     * @fontosdk
     */
    numberOfDecimals?: FdsNumberOfDecimals;
    /**
     * {@inheritDoc ../../types#FdsOnChangeCallback}
     *
     * @fontosdk
     */
    onChange?: FdsOnChangeCallback;
    /**
     * {@inheritDoc ../../types#FdsPlaceholder}
     *
     * @fontosdk
     */
    placeholder?: FdsPlaceholder;
    /**
     * @remarks
     * The size of steps to use when using the button to step through numbers.
     *
     * @fontosdk
     */
    step?: number;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * {@inheritDoc ../../types#FdsValidateCallback}
     *
     * @fontosdk
     */
    validate?: FdsValidateCallback;
    /**
     * {@inheritDoc ../../types#FdsNumberValue}
     *
     * @fontosdk
     */
    value?: FdsNumberValue;
};
/**
 * @remarks
 * Renders a {@link NumberInput}, adding the functionality to step through values
 * using a buttons with a "plus" and "minus" icon with a specified step size.
 *
 * Keyboard behavior:
 *
 * - ArrowDown: subtract a step size from the value when focused and isDisabled is
 *   false.
 * - ArrowUp: add a step size to the value when focused and isDisabled is false.
 *
 * Note: this component will automatically round input values to the configured
 * numberOfDecimals and clamp it between -9007199254741 (about -9 trillion) and
 * 9007199254741 (about 9 trillion). This happens when the user loses focus on the
 * input field or releases the increment or decrement buttons.
 *
 * @see {@link fds-playground/numeric-stepper}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const NumericStepper: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default NumericStepper;
