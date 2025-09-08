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
    values?: FdsNumberValue[];
};
/**
 * @remarks
 * Renders a {@link NumberInput}, adding the functionality to input multiple
 * values. For each value in the values array a chip is rendered, allowing it to be
 * removed by clicking the remove icon within the chip.
 *
 * Note: this component will automatically round input values to the configured
 * numberOfDecimals and clamp it between -9007199254741 (about -9 trillion) and
 * 9007199254741 (about 9 trillion). This happens when the user loses focus on the
 * input field or releases the add button.
 *
 * @see {@link fds-playground/multiple-number-input}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MultipleNumberInput: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default MultipleNumberInput;
