import type { FC } from 'react';
import type { FdsIconName, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { OperationData, OperationName } from 'fontoxml-operations/src/types';
import type { FxFocusEditorWhenDone, FxHoverHighlightType, FxOperationIsDisabled, FxOperationIsSelected, FxOperationOnClickCallback } from './types';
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
     * The `contextNodeId` must also be set on the `operationData`.
     *
     * {@inheritDoc fontoxml-fx/src/types#FxHoverHighlightType}
     *
     * @fontosdk
     */
    hoverHighlightType?: FxHoverHighlightType;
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
     * Set the `contextNodeId` on the operation data for the hover
     * highlighting(`hoverHighlightType`).
     *
     * @fontosdk
     */
    operationData?: OperationData & {
        /**
         * @remarks
         * Context node identifier.
         *
         * @fontosdk
         */
        contextNodeId?: NodeId;
    };
    /**
     * @fontosdk
     */
    renderDrop?(...args: unknown[]): unknown;
    /**
     * @remarks
     * The tooltip for the menu item. This overrides the tooltipContent provided by the
     * operation (operation.description)
     *
     * {@inheritDoc fds/types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * A menu item that invokes and reflects the state of an operation.
 *
 * This component has the same behavior as {@link FxOperationMenuItem}, however it
 * allows you to specify a "renderDrop" property accepting a {@link Drop} component
 * with arbitrary content.
 *
 * @fontosdk importable
 */
declare const FxOperationMenuItemWithDrop: FC<Props>;
export default FxOperationMenuItemWithDrop;
