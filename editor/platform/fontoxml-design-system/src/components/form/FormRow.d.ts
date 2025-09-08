import type { FC, ReactNode } from 'react';
import type { FdsColorName, FdsIconName, FdsIsBold, FdsLabelPosition, FdsLabelValue, FdsOnMouseEnterCallback, FdsOnMouseLeaveCallback, FdsSpaceVerticalSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * @remarks
     * Whether or not to show a red asterisk symbol to indicate the form field inside
     * the form row is required.
     *
     * @fontosdk
     */
    hasRequiredAsterisk?: boolean;
    /**
     * @remarks
     * Whether or not the label is bold.
     *
     * @fontosdk
     */
    isLabelBold?: FdsIsBold;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    iconBeforeLabel?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    iconAfterLabel?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     */
    label: FdsLabelValue;
    /**
     * @remarks
     * The color of the label.
     *
     * @fontosdk
     */
    labelColorName?: FdsColorName;
    /**
     * {@inheritDoc ../../types#FdsLabelPosition}
     *
     * @fontosdk
     */
    labelPosition?: FdsLabelPosition;
    /**
     * {@inheritDoc ../../types#FdsOnMouseEnterCallback}
     *
     * @fontosdk
     */
    onMouseEnter?: FdsOnMouseEnterCallback;
    /**
     * {@inheritDoc ../../types#FdsOnMouseLeaveCallback}
     *
     * @fontosdk
     */
    onMouseLeave?: FdsOnMouseLeaveCallback;
    /**
     * {@inheritDoc ../../types#FdsSpaceVerticalSize}
     *
     * @fontosdk
     */
    spaceVerticalSize?: FdsSpaceVerticalSize;
};
/**
 * @remarks
 * Renders a row in a {@link Form} component, which should contain a single form
 * field or a set of form fields as children. FormRow renders a {@link Label} above
 * or before the form field, based on the "labelPosition" prop of the parent {@link
 * Form} component.
 *
 * @see {@link fds-playground/form}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const FormRow: FC<Props>;
export default FormRow;
