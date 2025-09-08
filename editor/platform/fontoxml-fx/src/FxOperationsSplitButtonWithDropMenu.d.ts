import type { FC } from 'react';
import type { OperationData } from 'fontoxml-operations/src/types';
import type { FxOperationConfig, FxOperationOnClickCallback } from './types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    dropButtonStateOperationData?: OperationData;
    /**
     * @fontosdk
     */
    dropButtonStateOperationName?: string;
    /**
     * @fontosdk
     */
    focusEditorWhenDone?: boolean;
    /**
     * @remarks
     * The icon that is displayed before the label in the button. This overrides the
     * icon provided by the first operation (operation.icon).
     *
     * @fontosdk
     */
    icon?: string;
    /**
     * @fontosdk
     */
    isDisabled?: boolean;
    /**
     * @fontosdk
     */
    isSelected?: boolean;
    /**
     * @remarks
     * The label of the button. This overrides the label provided by the first
     * operation (operation.label).
     *
     * @fontosdk
     */
    label?: string;
    /**
     * @remarks
     * Add additional onClick callback. The callback is called when the user clicks on
     * the left button (the right button toggles the drop menu) just after the
     * operation is executed.
     *
     * @fontosdk
     */
    onClick?: FxOperationOnClickCallback;
    /**
     * @remarks
     * Each operation will get their own menu item in the drop. The first operation in
     * the list is also used in the button.
     *
     * @fontosdk
     */
    operations: FxOperationConfig[];
    /**
     * @fontosdk
     */
    tooltipContent?: string;
    /**
     * @fontosdk
     */
    type?: 'default' | 'primary' | 'transparent' | 'warning';
};
/**
 * @remarks
 * Renders a (split) button that invokes and reflects the state of an operation
 * with a drop menu. Each operation in the `operations` array stands for one menu
 * item in the drop. The first operation in the `operations` array, is also used in
 * the button (in the left/main part of the split).
 *
 * If the open drop button (right/drop part of the split) should be disabled based
 * on an operation, use the `dropButtonStateOperationName` (and optionally
 * `dropButtonStateOperationData`) props to do so.
 *
 * If you want to customize the drop and/or change the operation used in the button
 * (left/main part), you have to use {@link FxOperationSplitButtonWithDrop}
 * instead.
 *
 * If you don't want a split button at all, but just a normal button that opens a
 * drop. And the state of that button should be based on the state of an operation,
 * use a {@link FxOperationStateButtonWithDrop} instead. And use its
 * `dropButtonStateOperationName` (and optionally `dropButtonStateOperationData`)
 * props.
 *
 * If the (split) button should not invoke and reflect the state of a operation,
 * use a normal {@link SplitButtonWithDrop} or {@link ButtonWithDrop} with a {@link
 * Menu} with {@link FxOperationMenuItem} components inside.
 *
 * @fontosdk importable
 */
declare const FxOperationsSplitButtonWithDropMenu: FC<Props>;
export default FxOperationsSplitButtonWithDropMenu;
