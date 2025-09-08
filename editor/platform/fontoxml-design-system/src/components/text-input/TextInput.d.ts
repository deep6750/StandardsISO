import type { FocusEventHandler } from 'react';
import type { FdsDir, FdsFormFeedback, FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsOnClickCallback, FdsOnDirChangeCallback, FdsOnKeyDownCallback, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsOnRefCallback, FdsPlaceholder, FdsStringValue, FdsTooltipContent, FdsValidateCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsDir}
     *
     * @fontosdk
     */
    dir?: FdsDir;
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
     * {@inheritDoc ../../types#FdsOnDirChangeCallback}
     *
     * @fontosdk
     */
    onDirChange?: FdsOnDirChangeCallback;
    /**
     * {@inheritDoc ../../types#FdsOnKeyDownCallback}
     *
     * @fontosdk
     */
    onKeyDown?: FdsOnKeyDownCallback;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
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
     * {@inheritDoc ../../types#FdsStringValue}
     *
     * @fontosdk
     */
    value?: FdsStringValue;
};
/**
 * @remarks
 * Renders an input field, allowing any textual content. TextInput displays a
 * single row, making it suitable for the input of relatively short content such as
 * a person's name.
 *
 * When multiple rows of text are required to be seen at the same time, consider
 * using {@link TextArea} instead.
 *
 * @see {@link fds-playground/text-input}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const TextInput: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLInputElement>>;
export default TextInput;
