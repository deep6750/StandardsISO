import type { FdsIsDisabled, FdsLabelValue, FdsName, FdsOnChangeCallback, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsTooltipContent, FdsValidateCallback, FdsValue } from '../../types';
/**
 * An array of items for which a radio button (icon) is rendered.
 * Each item has a label and value property, and optionally a flag to disable that option.
 * The label property is required and can be either a string to render a Label or any valid
 * ReactNode, which is rendered directly. This allows you to render any component as the
 * label of a radio button.
 *
 * @fontosdk
 */
declare type RadioButtonItem = {
    /**
     * @fontosdk
     */
    label: FdsLabelValue;
    /**
     * @fontosdk
     */
    value?: FdsValue;
    /**
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
};
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * This specifies whether to render the radio buttons below one another (using
     * 'column') or next to one another (using 'row'). Defaults to 'column'. Note: CSS'
     * column-reverse and row-reverse are not supported. If you want to reverse the
     * order, simply reverse the order of the specified items array instead.
     *
     * @fontosdk
     */
    flexDirection?: 'column' | 'row';
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc RadioButtonItem}
     *
     * @fontosdk
     */
    items: RadioButtonItem[];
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
    value?: FdsValue;
};
/**
 * @remarks
 * A group of radio button fields, which allows only one field to be selected at a
 * time. This component is generally used to display a small set of multiple choice
 * options. When a large set of items is present, consider using {@link
 * SingleSelect} instead.
 *
 * @see {@link fds-playground/radio-button-group}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const RadioButtonGroup: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default RadioButtonGroup;
