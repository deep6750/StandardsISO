import type { FC } from 'react';
import type { FdsIconName, FdsRenderDrop, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { OperationData, OperationName } from 'fontoxml-operations/src/types';
import type { FxFocusEditorWhenDone, FxOperationIsDisabled, FxOperationIsSelected } from './types';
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
    dropButtonStateOperationName: OperationName;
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
 * Renders a button that opens a drop. The button state depends on the given
 * `dropButtonStateOperationName` (and optional `dropButtonStateOperationData`)
 * props.
 *
 * Primarily used when rendering a set of {@link FxOperationMenuItem} components
 * inside of the {@link Drop} and {@link Menu}, and you would like to reflect the
 * state of the menu items in the state of the button (for example, disabling it
 * when all menu items are disabled).
 *
 * If you would like the button to also invoke the operation, consider using a
 * {@link FxOperationSplitButtonWithDrop} instead. If you would like the button to
 * not reflect the state of an operation, use {@link ButtonWithDrop} or {@link
 * SplitButtonWithDrop} instead.
 *
 * If you want to render a {@link Drop} with a {@link Menu} with {@link
 * FxOperationMenuItem} components, consider using the easier convenience component
 * {@link FxOperationsSplitButtonWithDropMenu} instead.
 *
 * @fontosdk importable
 */
declare const FxOperationStateButtonWithDrop: FC<Props>;
export default FxOperationStateButtonWithDrop;
