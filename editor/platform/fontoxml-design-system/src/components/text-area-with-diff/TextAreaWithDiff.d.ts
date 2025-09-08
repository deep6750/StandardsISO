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
     * @remarks
     * The original value to compare the current "value" against.
     *
     * Important: Make sure to set BOTH the "value" and the "originalValue" props to
     * start with an empty diff. Then only update the "value" prop when "onChange" is
     * called.
     *
     * {@inheritDoc ../../types#FdsStringValue}
     *
     * @fontosdk
     */
    originalValue?: FdsStringValue;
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
 * A special version of {@link TextArea} that has an extra "originalValue" prop.
 * This prop is compared to the current "value" and a "Show changes" text link is
 * rendered below the text area to toggle between an editable text area and a
 * non-editable diff view. The diff is visualized by rendering red strikethrough
 * and underlined text for deletions and green underlined text for additions.
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const TextAreaWithDiff: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement | HTMLTextAreaElement>>;
export default TextAreaWithDiff;
