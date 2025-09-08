import type { OperationData, OperationName } from 'fontoxml-operations/src/types';
import type { FxUseOperationResult } from './types';
/**
 * @fontosdk
 */
declare type UseOperationOptions = {
    /**
     * Whether or not the editor (content view) should be
     * focused after the operation with the given operationName
     * is executed (using executeOperation as given to the
     * children function of this component). This will not apply
     * for other executions of the operation, outside of this
     * component.
     *
     * @fontosdk
     */
    focusEditorAfterExecuting?: boolean;
};
/**
 * @remarks
 * A React hook which allows you to get the context for an operation based on the
 * provided operationName and operationData. Additionally this hook provides you
 * with an executeOperation function.
 *
 * @fontosdk importable
 *
 * @param operationName - The operationName to retrieve the context for. Defaults
 *                        to 'do-nothing' if falsy.
 * @param operationData - The operationData to pass to the operation.
 * @param options       -
 */
export default function useOperation(operationName?: OperationName | null, operationData?: OperationData | null, { focusEditorAfterExecuting }?: UseOperationOptions): FxUseOperationResult;
export {};
