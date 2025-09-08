import type { ReactNode } from 'react';
import type { FdsIsDisabled, FdsLabelValue, FdsName, FdsOnChangeCallback, FdsPlaceholder, FdsTooltipContent, FdsValidateCallback, FdsValue } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The human readable label which should be presented inside the "add" button.
     *
     * Defaults to "Add".
     *
     * @fontosdk
     */
    addButtonLabel?: FdsLabelValue;
    /**
     * @remarks
     * The initial value of the component when adding it using the "add" button.
     *
     * @fontosdk
     */
    initialValue?: FdsValue;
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
     * Defaults to "Click "Add" to enter a new value.".
     *
     * @fontosdk
     */
    placeholder?: FdsPlaceholder;
    /**
     * @remarks
     * The content of the tooltip that is displayed when hovering over the thrash can
     * icon.
     *
     * You can use either a string or a ReactElement for the tooltip contents:
     *
     * - string: the textual content of the tooltip
     * - ReactElement: a React Element (instance of a React Component, usually created
     *   with JSX)
     *
     * Defaults to "Remove this value from the list.".
     *
     * @fontosdk
     */
    removeButtonTooltipContent?: ReactNode;
    /**
     * @remarks
     * A callback that is called for each value in the values array, which should
     * return a form field instance.
     *
     * @fontosdk
     */
    renderFormField: ({ value, isDisabled, onChange, onFocusableRef, }: {
        /**
         * {@inheritDoc ../../types#FdsValue}
         *
         * @fontosdk
         */
        value: FdsValue;
        /**
         * {@inheritDoc ../../types#FdsIsDisabled}
         *
         * @fontosdk
         */
        isDisabled: FdsIsDisabled;
        /**
         * {@inheritDoc ../../types#FdsOnChangeCallback}
         *
         * @fontosdk
         */
        onChange: FdsOnChangeCallback;
        /**
         * @remarks
         * A callback that is called whenever the form field's(or part of the form field)
         * ref changes. Use this callback to get the ref (or the domNode) of the form field
         * (or part of the form field) so it can be focused when the MultipleValuesInput is
         * focused.
         *
         * @fontosdk
         */
        onFocusableRef: (domNode: HTMLElement) => void;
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
     * {@inheritDoc ../../types#FdsValue}
     *
     * @fontosdk
     */
    values?: FdsValue[];
};
/**
 * @remarks
 * Wraps a form field to allow adding multiple values with that same component.
 * Renders a button allowing the user to add new values, which will cause another
 * row to appear with the provided form component. Eventually input of all values
 * is aggregated into a single array and is passed to the onChange prop.
 *
 * @see {@link fds-playground/multiple-values-input}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MultipleValuesInput: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default MultipleValuesInput;
