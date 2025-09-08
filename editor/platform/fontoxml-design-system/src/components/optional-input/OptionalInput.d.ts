import type { FdsBooleanValue, FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsOnRefCallback, FdsTooltipContent, FdsValidateCallback } from '../../types';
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
     * @remarks
     * A callback that is called at render time, which should return a form field
     * instance.
     *
     * @fontosdk
     */
    renderFormField: ({ isDisabled, onFocusableRef, }: {
        /**
         * {@inheritDoc ../../types#FdsIsDisabled}
         *
         * @fontosdk
         */
        isDisabled: FdsIsDisabled;
        /**
         * @remarks
         * A callback that is called whenever the form field's(or part of the form field)
         * ref changes. Use this callback to get the ref (or the domNode) of the form field
         * (or part of the form field) so it can be focused when the OptionalInput is
         * focused.
         *
         * @fontosdk
         */
        onFocusableRef: FdsOnRefCallback;
    }) => JSX.Element;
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
     * {@inheritDoc ../../types#FdsBooleanValue}
     *
     * @fontosdk
     */
    value?: FdsBooleanValue;
};
/**
 * @remarks
 * Wraps a form component to make it support optionally adding a value.
 * OptionalInput renders a {@link Checkbox} next to the form component which allows
 * toggling its disabled state.
 *
 * @see {@link fds-playground/optional-input}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const OptionalInput: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default OptionalInput;
