import type { FocusEventHandler } from 'react';
import type { FdsDecimalSeparator, FdsIsDisabled, FdsName, FdsNumberOfDecimals, FdsNumberValue, FdsOnChangeCallback, FdsOnClickCallback, FdsOnKeyDownCallback, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsOnRefCallback, FdsPlaceholder, FdsTooltipContent, FdsValidateCallback } from '../../types';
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
    value?: FdsNumberValue;
};
/**
 * @remarks
 * Renders an input field, only allowing numeric values. Additionally the value
 * will be rounded automatically based on the specified maximum number of decimals.
 *
 * Note: this component will automatically round input values to the configured
 * numberOfDecimals and clamp it between -9007199254741 (about -9 trillion) and
 * 9007199254741 (about 9 trillion). This happens when the user loses focus on the
 * input field.
 *
 * @see {@link fds-playground/number-input}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const NumberInput: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLInputElement>>;
export default NumberInput;
