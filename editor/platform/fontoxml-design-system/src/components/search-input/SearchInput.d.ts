import type { FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsOnKeyDownCallback, FdsOnRefCallback, FdsPlaceholder, FdsStringValue, FdsTooltipContent, FdsValidateCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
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
     * {@inheritDoc ../../types#FdsOnKeyDownCallback}
     *
     * @fontosdk
     */
    onKeyDown?: FdsOnKeyDownCallback;
    /**
     * @remarks
     * A callback that is called whenever the submit button is clicked.
     *
     * @fontosdk
     */
    onSubmitButtonClick?: () => void;
    /**
     * {@inheritDoc ../../types#FdsPlaceholder}
     *
     * @fontosdk
     */
    placeholder?: FdsPlaceholder;
    /**
     * @remarks
     * Renders an arbitrary results counter, should generally return a {@link Label}.
     *
     * @fontosdk
     */
    renderResultsCounter?: () => JSX.Element | undefined;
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
 * Renders a {@link TextInput} with a submit button used for searching within a
 * desired context. Optionally also renders an arbitrary results counter.
 *
 * @see {@link fds-playground/search-input}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SearchInput: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLInputElement>>;
export default SearchInput;
