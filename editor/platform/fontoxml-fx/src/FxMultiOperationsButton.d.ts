import type { FC } from 'react';
import type { FdsIconName, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { FxFocusEditorWhenDone, FxOperationConfig, FxOperationIsDisabled, FxOperationIsSelected, FxOperationOnClickCallback } from './types';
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
     * the operation (operation.icon) and provided by the `operations` array.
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
     * {@inheritDoc fontoxml-fx/src/types#FxOperationIsSelected}
     *
     * @fontosdk
     */
    isSelected?: FxOperationIsSelected;
    /**
     * @remarks
     * The label of the button. This overrides the label provided by the operation
     * (operation.label) and provided by the `operations` array.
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
     * The first enabled or else the first operation in the list, is used in the
     * button.
     *
     * {@inheritDoc fontoxml-fx/src/types#FxOperationConfig}
     *
     * @fontosdk
     */
    operations: FxOperationConfig[];
    /**
     * @remarks
     * The tooltip for the button. This overrides the tooltipContent provided by the
     * operation (operation.description) and provided by the `operations` array.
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
 * Renders a button that invokes and reflects the state of an operation. The first
 * enabled or else the first operation in the `operations` array, is used in the
 * button. This is updated every time the state of one of the operations changes.
 *
 * @fontosdk importable
 */
declare const FxMultiOperationsButton: FC<Props>;
export default FxMultiOperationsButton;
