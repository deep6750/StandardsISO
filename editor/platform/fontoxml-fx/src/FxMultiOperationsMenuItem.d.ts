import type { FC } from 'react';
import type { FdsIconName, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { OperationData } from 'fontoxml-operations/src/types';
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
     * The label of the menu item. This overrides the label provided by the operation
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
     * The first enabled or else the first operation in the list, is used in the menu
     * item.
     *
     * {@inheritDoc fontoxml-fx/src/types#FxOperationConfig}
     *
     * @fontosdk
     */
    operations: FxOperationConfig[];
    /**
     * @remarks
     * The tooltip for the menu item. This overrides the tooltipContent provided by the
     * operation (operation.description) and provided by the `operations` array.
     *
     * {@inheritDoc fds/types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * Renders a menu item that invokes and reflects the state of an operation. The
 * first enabled or else the first operation in the `operations` array, is used in
 * the menu item. This is updated every time the state of one of the operations
 * changes.
 *
 * @fontosdk importable
 */
declare const FxMultiOperationsMenuItem: FC<Props>;
export default FxMultiOperationsMenuItem;
