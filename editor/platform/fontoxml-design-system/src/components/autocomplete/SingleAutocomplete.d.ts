import type { FdsEmptyVisual, FdsIsDisabled, FdsItemWithLabelAndValue, FdsName, FdsOnChangeCallback, FdsOnRefCallback, FdsPlaceholder, FdsRenderEmptyMessageCallback, FdsTooltipContent, FdsValidateCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsEmptyVisual}
     *
     * @fontosdk
     */
    emptyVisual?: FdsEmptyVisual;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsItemWithLabelAndValue}
     *
     * @fontosdk
     */
    items: (FdsItemWithLabelAndValue & {
        /**
         * @fontosdk
         */
        value: number | string;
    })[];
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
     * {@inheritDoc ../../types#FdsRenderEmptyMessageCallback}
     *
     * @fontosdk
     */
    renderEmptyMessage?: FdsRenderEmptyMessageCallback;
    /**
     * @remarks
     * Whether or not a clear button to empty the text input is displayed on the right
     * of it.
     *
     * @fontosdk
     */
    showClearButton?: boolean;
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
     * {@inheritDoc ../../types#FdsValue}
     *
     * @fontosdk
     */
    value?: number | string;
};
/**
 * @remarks
 * An autocompletable {@link TextInput} with an {@link ItemsMenu} inside a {@link
 * Drop} for rendering the autocomplete suggestions. Allows for toggling a single
 * item. The toggled item (label) is displayed as the value of the {@link
 * TextInput}.
 *
 * Keyboard behavior:
 *
 * - ArrowDown: open the {@link Drop}
 * - Escape: close the {@link Drop}
 *
 * @see {@link fds-playground/single-autocomplete}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SingleAutocomplete: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLInputElement>>;
export default SingleAutocomplete;
