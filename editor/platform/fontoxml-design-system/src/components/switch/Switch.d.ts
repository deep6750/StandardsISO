import type { FdsBooleanValue, FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsTooltipContent, FdsValidateCallback } from '../../types';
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
     * The human readable label representing the falsy value.
     *
     * @fontosdk
     */
    falseLabel?: string;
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
     * @remarks
     * The human readable label representing the truthy value.
     *
     * @fontosdk
     */
    trueLabel?: string;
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
 * A switch button, allowing the user to toggle a single boolean value. Renders a
 * round handle which represents the current value and animates a sliding movement
 * when toggling the value.
 *
 * @see {@link fds-playground/switch}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Switch: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default Switch;
