import type { FC } from 'react';
import type { FdsIconName, FdsRenderDrop, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { OperationData, OperationName } from 'fontoxml-operations/src/types';
import type { FxFocusEditorWhenDone, FxOperationIsDisabled, FxOperationIsSelected, FxOperationOnClickCallback } from './types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Additional operation data, which will be added to the stepData of the operation
     * as specified in the "dropButtonStateOperationName" prop.
     *
     * @fontosdk
     */
    dropButtonStateOperationData?: OperationData;
    /**
     * @remarks
     * The name of the registered operation used to determine the state of the drop
     * button rendered in this component. If the operation returns a state that sets
     * "enabled" to be "false" the drop button will be disabled (clicking it won't open
     * the drop).
     *
     * This operation should represent the state from the contents of the drop.
     *
     * @fontosdk
     */
    dropButtonStateOperationName?: OperationName;
    /**
     * {@inheritDoc fontoxml-fx/src/types#FxFocusEditorWhenDone}
     *
     * @fontosdk
     */
    focusEditorWhenDone?: FxFocusEditorWhenDone;
    /**
     * {@inheritDoc fds/types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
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
     * {@inheritDoc fds/types#FdsLabelValue}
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
     * @fontosdk
     */
    renderDrop: FdsRenderDrop;
    /**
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
 * Renders a (split) button that invokes and reflects the state of a given
 * operation(Name) with a drop. The contents of the drop are up to you using the
 * `renderDrop` prop.
 *
 * If the open drop button (right/drop part of the split) should be disabled based
 * on an operation, use the `dropButtonStateOperationName` (and optionally
 * `dropButtonStateOperationData`) props to do so.
 *
 * If you want to render a {@link Menu} with a list of {@link
 * FxOperationMenuItem}s, consider using the {@link
 * FxOperationsSplitButtonWithDropMenu}. Note however, using that component you can
 * no longer specifify what the operation for the left/main part of the split
 * button should be, it is always the first operation of the list of operations as
 * described in {@link FxOperationsSplitButtonWithDropMenu}.
 *
 * If you don't want a split button at all, but just a normal button that opens a
 * drop whose state is based on the state of an operation, use a {@link
 * FxOperationStateButtonWithDrop} instead. And use its
 * `dropButtonStateOperationName` (and optionally `dropButtonStateOperationData`)
 * props.
 *
 * If the (split) button should not invoke and reflect the state of a operation,
 * use a normal {@link SplitButtonWithDrop} or {@link ButtonWithDrop} with a {@link
 * Menu} with {@link FxOperationMenuItem} components inside.
 *
 * @fontosdk importable
 */
declare const FxOperationSplitButtonWithDrop: FC<Props>;
export default FxOperationSplitButtonWithDrop;
