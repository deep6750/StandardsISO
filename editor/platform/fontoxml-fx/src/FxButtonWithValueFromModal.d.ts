import type { ComponentType } from 'react';
import type { FdsIconName, FdsIsDisabled, FdsLabelValue, FdsName, FdsOnChangeCallback, FdsTooltipContent, FdsValidateCallback, FdsValue } from 'fontoxml-design-system/src/types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The label of the button.
     *
     * @fontosdk
     */
    buttonLabel?: FdsLabelValue;
    /**
     * @remarks
     * An icon located in front of the button label.
     *
     * {@inheritDoc fds/types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * @remarks
     * An icon located after the button label.
     *
     * {@inheritDoc fds/types#FdsIconName}
     *
     * @fontosdk
     */
    iconAfter?: FdsIconName;
    /**
     * {@inheritDoc fds/types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * @remarks
     * The modal to open on button click. See {@link
     * fonto-documentation/docs/configure/custom-ui/create-a-modal.xml | Create a
     * modal} for a guide on how to make a modal.
     *
     * @fontosdk
     */
    ModalComponent: ComponentType;
    /**
     * {@inheritDoc fds/types#FdsName}
     *
     * @fontosdk
     */
    name?: FdsName;
    /**
     * {@inheritDoc fds/types#FdsOnChangeCallback}
     *
     * @fontosdk
     */
    onChange?: FdsOnChangeCallback;
    /**
     * @remarks
     * The tooltip for the button.
     *
     * {@inheritDoc fds/types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * {@inheritDoc fds/types#FdsValidateCallback}
     *
     * @fontosdk
     */
    validate?: FdsValidateCallback;
    /**
     * @remarks
     * The value set for this component.
     *
     * @fontosdk
     */
    value?: FdsValue;
};
/**
 * @remarks
 * This component wraps the {@link ButtonWithValue} component to allow the button
 * to obtain its value from a modal. For use in {@link Form} components.
 *
 * @fontosdk importable
 */
declare const FxButtonWithValueFromModal: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default FxButtonWithValueFromModal;
