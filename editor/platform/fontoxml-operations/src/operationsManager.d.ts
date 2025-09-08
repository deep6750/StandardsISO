import Notifier from 'fontoxml-utils/src/Notifier';
import type { Operation, OperationState, OperationStep, OperationStepData } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link operationsManager} instance
 * directly.
 *
 * Operations control all interaction with the document and most state of the
 * application. The operationManager manages the operations pipeline. It may
 * execute operations and retrieve the state of an operation.
 *
 * More information can be found in our {@link
 * fonto-documentation/docs/configure/learn-more-about/operations.xml | Operations
 * concept page}. Also refer to our guide on {@link
 * fonto-documentation/docs/configure/operations.xml | creating operations}.
 *
 * @fontosdk
 */
declare class OperationsManager {
    private constructor();
    /**
     * @remarks
     * Cause the state of the given operation to be re-evaluated.
     *
     * This will also re-evaluate the state of any operation that uses this operation.
     *
     * @fontosdk
     *
     * @param operationName -
     */
    invalidateOperationStateByOperationName(operationName: string): void;
    /**
     * @remarks
     * Cause the state of any operation using the given step type to be re-evaluated.
     *
     * This includes any operation using the step type indirectly through another
     * operation.
     *
     * @fontosdk
     *
     * @param requestedStepType         - the part of the type before the `/`
     * @param requestedStepTypeInstance - the part of the type after the `/`
     */
    invalidateOperationStatesByStepType(requestedStepType: string, requestedStepTypeInstance?: string): void;
    /**
     * @remarks
     * Compute the state of the operation with the specified operation name, optionally
     * passing the specified `initialData` as its step data.
     *
     * @fontosdk
     *
     * @param operationName -
     * @param initialData   -
     *
     * @returns A promise to the state object
     */
    getOperationState(operationName: string, initialData?: OperationStepData): Promise<OperationState>;
    /**
     * @remarks
     * Execute the {@link Operation} with the specified operationName, optionally
     * passing the specified initialData as its step data. Returns a promise that
     * resolves to the resulting step data when the operation completes.
     *
     * Code calling this method should always handle rejection, to prevent console
     * errors about unhandled rejections.
     *
     * @fontosdk
     *
     * @param operationName -
     * @param initialData   -
     *
     * @returns A promise that resolves with the final combined step data,
     * or rejects without a value to represent cancellation, or rejects with an
     * error if there was one.
     */
    executeOperation(operationName: string, initialData?: OperationStepData): Promise<OperationStepData>;
    /**
     * @remarks
     * Provides a way to dynamically compose a set of alternatives. This method uses
     * `key` as a key of alternative operations' names. Moreover it can update
     * alternatives of an existing operation defined in an 'operation.json' file when
     * the operation keeps the alternative as a 'string' which is a key rather than an
     * array.
     *
     * Example usage: {@link tab}, {@link shift-tab}, {@link move-item-up} and {@link
     * move-item-down} operation handles their keybindings. A few alternative
     * operations are already added and new alternatives can be added as below. For
     * example, to add {@link rows-delete} operation for deleting a row(s) from a table
     * to shift+tab key.
     *
     * ```
     * 	operationsManager.addAlternativeOperation('shift-tab', 'rows-delete', 75);
     * ```
     *
     * @fontosdk
     *
     * @param key                      - The key under which to add the operation as an alternative
     * @param alternativeOperationName - The name of the operation name to register
     * @param priority                 - The place in the alternatives list. The highest priority takes
     *                                   precedence.
     */
    addAlternativeOperation(key: string, alternativeOperationName: string, priority: number): void;
}
/**
 * @remarks
 * Operations control all interaction with the document and most state of the
 * application. The operationManager manages the operations pipeline. It may
 * execute operations and retrieve the state of an operation.
 *
 * More information can be found in our {@link
 * fonto-documentation/docs/configure/learn-more-about/operations.xml | Operations
 * concept page}. Also refer to our guide on {@link
 * fonto-documentation/docs/configure/operations.xml | creating operations}.
 *
 * Please see {@link OperationsManager | the class definition} for more information
 * on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const operationsManager: OperationsManager;
export default operationsManager;
