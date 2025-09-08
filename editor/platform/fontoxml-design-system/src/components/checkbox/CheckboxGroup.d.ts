import type { ReactNode } from 'react';
import type { FdsIsDisabled, FdsLabelValue, FdsName, FdsOnChangeCallback, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsTooltipContent, FdsValidateCallback, FdsValue } from '../../types';
/**
 * @remarks
 * An item in a {@link CheckboxGroup} for which a checkbox (icon) is rendered.
 *
 * @fontosdk
 */
declare type CheckboxGroupItem = {
    /**
     * @fontosdk
     */
    label: FdsLabelValue | ReactNode;
    /**
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @fontosdk
     */
    value: FdsValue;
};
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * This specifies whether to render the check boxes below one another (using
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
     * @remarks
     * An array of items for which a checkbox (icon) is rendered. Each item has a label
     * and value property. The label property is required and can be either a string to
     * render a Label or any valid ReactNode, which is rendered directly. This allows
     * you to render any component as the label of a checkbox.
     *
     * @fontosdk
     */
    items: CheckboxGroupItem[];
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
     * @remarks
     * If a checkbox is checked, the value of the corresponding item is added to this
     * list of values.
     *
     * To pre-select a checkbox, add its item value to this list
     * initially. If a checkbox is unchecked, the value is removed from this list. If a
     * checkbox becomes "indeterminate", its value is not added to this list.
     *
     * Note: you cannot specify the "indeterminate" state for items/Checkboxes
     * in this component.
     *
     * @fontosdk
     */
    values?: FdsValue[];
};
/**
 * @remarks
 * A group of {@link Checkbox} components which allows multiple {@link Checkbox}
 * components to be selected at the same time. This component is generally used to
 * display a small set of multiple choice options. When a large set of items is
 * present, consider using {@link MultipleAutocomplete} instead.
 *
 * @see {@link fds-playground/checkbox-group}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const CheckboxGroup: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default CheckboxGroup;
