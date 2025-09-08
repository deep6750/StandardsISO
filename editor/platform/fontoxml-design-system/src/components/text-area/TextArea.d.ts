import type { FdsDir, FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsOnDirChangeCallback, FdsPlaceholder, FdsStringValue, FdsTooltipContent, FdsValidateCallback } from '../../types';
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
     * {@inheritDoc ../../types#FdsPlaceholder}
     *
     * @fontosdk
     */
    placeholder?: FdsPlaceholder;
    /**
     * @remarks
     * The number of text lines that should be visible before overflowing and showing a
     * vertical scrollbar.
     *
     * When passing in a number, you specify a fixed amount of text lines.
     *
     * When passing in an object with properties "minimum" and "maximum", the TextArea
     * will auto-grow based on the amount of text lines present in the TextArea.
     * Starting at the specified minimum and not exceeding the specified maximum. If
     * the number of maximum rows is exceeded, a scrollbar will show.
     *
     * @fontosdk
     */
    rows?: number | {
        /**
         * @fontosdk
         */
        minimum: number;
        /**
         * @fontosdk
         */
        maximum: number;
    };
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
 * Renders an input field, allowing any textual content. TextArea displays multiple
 * rows at the same time, making it suitable for the input of longer content such
 * as descriptions or comments. If the amount of rows exceed the amount of rows
 * provided by the "rows" prop, TextArea will overflow and show a vertical
 * scrollbar.
 *
 * When only a single row of text is required to be seen at a time, consider using
 * {@link TextInput} instead.
 *
 * @see {@link fds-playground/text-area}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const TextArea: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLTextAreaElement>>;
export default TextArea;
