import type { FC } from 'react';
import type { FdsColorName, FdsIconName, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { OperationData, OperationName } from 'fontoxml-operations/src/types';
import type { FxFocusEditorWhenDone, FxOperationIsDisabled, FxOperationOnClickCallback } from './types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc fds/types#FdsColorName}
     *
     * @fontosdk
     */
    colorName?: FdsColorName;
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
     * {@inheritDoc fds/types#FdsIconAfterName}
     *
     * @fontosdk
     */
    iconAfter?: FdsIconName;
    /**
     * {@inheritDoc fds/types#FdsIsBold}
     *
     * @fontosdk
     */
    isBold?: boolean;
    /**
     * {@inheritDoc fontoxml-fx/src/types#FxOperationIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FxOperationIsDisabled;
    /**
     * {@inheritDoc fds/types#FdsLabelValue}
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
     * {@inheritDoc fds/types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?(...args: unknown[]): unknown;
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
     * The size of font to render. The possible values are:
     *
     * - 's'
     * - 'm'
     *
     * Defaults to 'm'.
     *
     * @fontosdk
     */
    size?: 'm' | 's';
    /**
     * {@inheritDoc fds/types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * A text link that invokes and reflects the state of an operation.
 *
 * @fontosdk importable
 */
declare const FxOperationTextLink: FC<Props>;
export default FxOperationTextLink;
