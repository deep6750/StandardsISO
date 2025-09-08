import type { ReactNode } from 'react';
import type { FdsIsDisabled, FdsLabelValue, FdsName, FdsOnChangeCallback, FdsTooltipContent, FdsValidateCallback } from '../../types';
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
     * @remarks
     * Either a string, for which a Label component is used to render that string, or
     * any valid ReactNode, which is rendered directly.
     *
     * @fontosdk
     */
    label?: FdsLabelValue | ReactNode;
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
     * @remarks
     * Either true or false (booleans) or "indeterminate" (string), defaults to false.
     * When toggling a checkbox that is "indeterminate" it becomes true.
     *
     * @fontosdk
     */
    value?: boolean | 'indeterminate';
};
/**
 * @remarks
 * Toggles a single boolean value, rendering a square border, and a check mark when
 * checked (true). It can also be (programmatically) set to the "indeterminate"
 * state (by specifying "indeterminate" as its value). This is rendered as a square
 * border with a minus sign in it.
 *
 * When you need to implement multiple Checkbox components for the same piece of
 * data (selecting several options in a list), consider using a {@link
 * CheckboxGroup} instead.
 *
 * Keyboard behavior:
 *
 * - Enter: call the onChange prop when focused and isDisabled is false.
 *
 * @see {@link fds-playground/checkbox}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Checkbox: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default Checkbox;
