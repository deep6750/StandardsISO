import type { AriaAttributes } from 'react';
import type { FdsDisableBorderRadiusOnSide, FdsIconName, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { OperationData, OperationName } from 'fontoxml-operations/src/types';
import type { FxFocusEditorWhenDone, FxOperationIsDisabled, FxOperationIsSelected, FxOperationOnClickCallback } from './types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc fontoxml-fx/src/types#FxFocusEditorWhenDone}
     *
     * @fontosdk
     */
    focusEditorWhenDone?: FxFocusEditorWhenDone;
    /**
     * @remarks
     * The icon that is displayed before the label. This overrides the icon provided by
     * the operation (operation.icon).
     *
     * {@inheritDoc fds/types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * @remarks
     * The icon that is displayed after the label.
     *
     * {@inheritDoc fds/types#FdsIconName}
     *
     * @fontosdk
     */
    iconAfter?: FdsIconName;
    /**
     * {@inheritDoc fontoxml-fx/src/types#FxOperationIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FxOperationIsDisabled;
    /**
     * {@inheritDoc fds/types#FdsIsHighlighted}
     *
     * @fontosdk
     */
    isHighlighted?: boolean;
    /**
     * {@inheritDoc fontoxml-fx/src/types#FxOperationIsSelected}
     *
     * @fontosdk
     */
    isSelected?: FxOperationIsSelected;
    /**
     * @remarks
     * The label of the button. This overrides the label provided by the operation
     * (operation.label).
     *
     * @fontosdk
     */
    label?: string;
    /**
     * {@inheritDoc fontoxml-fx/src/types#FxOperationOnClickCallback}
     *
     * @fontosdk
     */
    onClick?: FxOperationOnClickCallback;
    /**
     * @remarks
     * The operation name.
     *
     * @fontosdk
     */
    operationName: OperationName;
    /**
     * @remarks
     * The operation data to evaluate the operation with.
     *
     * @fontosdk
     */
    operationData?: OperationData;
    /**
     * @remarks
     * The tooltip for the button. This overrides the tooltipContent provided by the
     * operation (operation.description)
     *
     * {@inheritDoc fds/types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @fontosdk
     */
    type?: 'default' | 'primary' | 'transparent' | 'warning';
};
/**
 * @remarks
 * A {@link Button} that invokes and reflects the state of an operation.
 *
 * @fontosdk importable
 */
declare const FxOperationButton: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default FxOperationButton;
