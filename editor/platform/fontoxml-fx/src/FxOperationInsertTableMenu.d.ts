import type { FC } from 'react';
import type { OperationData, OperationName } from 'fontoxml-operations/src/types';
import type { FxFocusEditorWhenDone, FxOperationIsDisabled, FxOperationOnClickCallback } from './types';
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
     * {@inheritDoc fontoxml-fx/src/types#FxOperationIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FxOperationIsDisabled;
    /**
     * @remarks
     * The number of columns contained in the grid. Defaults to 10.
     *
     * @fontosdk
     */
    maximumNumberOfColumns?: number;
    /**
     * @remarks
     * The number of rows contained in the grid. Defaults to 8.
     *
     * @fontosdk
     */
    maximumNumberOfRows?: number;
    /**
     * {@inheritDoc fontoxml-fx/src/types#FxOperationOnClickCallback}
     *
     * @fontosdk
     */
    onClick?: FxOperationOnClickCallback;
    /**
     * @remarks
     * The operation data to evaluate the operation with.
     *
     * @fontosdk
     */
    operationData?: OperationData;
    /**
     * @remarks
     * The operation that will insert the table, given the Object
     * `{ columm: number, row: number }` will be added to the operation data.
     *
     * @fontosdk
     */
    operationName: OperationName;
};
/**
 * @remarks
 * Renders a menu with a grid in which the size of the table to be inserted can be
 * determined. Place this inside the {@link Drop} component instead of the {@link
 * Menu} component.
 *
 * The grid will grow and shrink depending on where the cursor is and on what the
 * maximum and minium number of rows and columns are.
 *
 * @fontosdk importable
 */
declare const FxOperationInsertTableMenu: FC<Props>;
export default FxOperationInsertTableMenu;
