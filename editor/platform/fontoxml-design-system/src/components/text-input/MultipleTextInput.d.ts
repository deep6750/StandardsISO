import type { FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsPlaceholder, FdsStringValue, FdsTooltipContent, FdsValidateCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The human readable label for the "add" button.
     *
     * @fontosdk
     */
    addButtonLabel?: string;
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
     * @remarks
     * A list of string values.
     *
     * {@inheritDoc ../../types#FdsStringValue}
     *
     * @fontosdk
     */
    values?: FdsStringValue[];
};
/**
 * @remarks
 * Renders a {@link TextInput}, adding the functionality to input multiple values.
 * For each value in the values array a chip is rendered, allowing it to be removed
 * by clicking the remove icon within the chip.
 *
 * @see {@link fds-playground/multiple-text-input}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MultipleTextInput: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default MultipleTextInput;
