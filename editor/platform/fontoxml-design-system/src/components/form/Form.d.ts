import type { FC, ReactNode } from 'react';
import type { FdsFormFeedback, FdsFormFeedbackByName, FdsFormValueByName, FdsIsScrollContainer, FdsLabelPosition, FdsPaddingSize, FdsSpaceVerticalSize, FdsValue } from '../../types';
/**
 * @remarks
 *
 * Describes a new state for a form field.
 *
 * @example
 * ```js
 * {
 *     name: 'myFormField',
 *     feedback: {
 *         connotation: 'error',
 *         message: 'My form field is required'
 *     },
 *     value: null
 * }
 * ```
 *
 * @fontosdk
 */
declare type OnFieldChangeParameters = {
    /**
     * @remarks
     *
     * The name of the field that has changed
     *
     * @fontosdk
     */
    name: string;
    /**
     * @remarks
     *
     * The feedback that is currently applied for the field
     *
     * @fontosdk
     */
    feedback: FdsFormFeedback;
    /**
     * @remarks
     *
     * The new value for this field
     *
     * @fontosdk
     */
    value: FdsValue;
};
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsFormFeedbackByName}
     *
     * @fontosdk
     */
    feedbackByName?: FdsFormFeedbackByName;
    /**
     * {@inheritDoc ../../types#FdsLabelPosition}
     *
     * @fontosdk
     */
    labelPosition?: FdsLabelPosition;
    /**
     * {@inheritDoc ../../types#FdsIsScrollContainer}
     *
     * @fontosdk
     */
    isScrollContainer?: FdsIsScrollContainer;
    /**
     * @remarks
     * A callback that is called whenever a component is being blurred (loses its
     * focused state).
     *
     * @fontosdk
     *
     * @param name - - The name of the form field that is blurred.
     */
    onFieldBlur?: (name: string) => void;
    /**
     * @remarks
     * A callback that is called whenever a component's value changes.
     *
     * This callback is called just before the "validate" prop callback is called.
     *
     * Use this callback to update local state which in turn should update the value
     * prop of the component whose callback just fired.
     *
     * @fontosdk
     *
     * @param parameters          -
     */
    onFieldChange?: ({ name, feedback, value, }: OnFieldChangeParameters) => void;
    /**
     * @remarks
     * A callback that is called whenever a component is being focused..
     *
     * @fontosdk
     *
     * @param name - - The name of the form field that is focused.
     */
    onFieldFocus?: (name: string) => void;
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * {@inheritDoc ../../types#FdsSpaceVerticalSize}
     *
     * @fontosdk
     */
    spaceVerticalSize?: FdsSpaceVerticalSize;
    /**
     * {@inheritDoc ../../types#FdsFormValueByName} importable
     *
     * @fontosdk
     */
    valueByName?: FdsFormValueByName;
};
/**
 * @remarks
 * Aggregates values and feedback returned from child form components. The child
 * form components don't have to be direct children of the form. It's recommended
 * to use FormRow components as direct children since Form also serves as a styling
 * container for {@link FormRow} components, preserving the vertical spacing
 * between these components.
 *
 * When using Form, it's required to implement the "name" prop on your form
 * components. This name will be used in "feedbackByName" and "valueByName".
 *
 * @see {@link fds-playground/form}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Form: FC<Props>;
export default Form;
