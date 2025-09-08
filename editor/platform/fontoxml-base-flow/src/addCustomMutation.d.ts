import type { CustomMutation } from './types';
/**
 * @remarks
 * Register a custom mutation, a callback to manipulate the XML of a document
 * directly.
 *
 * @fontosdk importable
 *
 * @param mutationName       - The name used to refer to this mutation from operations (using a step of
 *                             type custom-mutation/[mutationName]).
 * @param callback           - The function called to perform the XML mutation.
 * @param getTransactionInfo - For internal use only, do not use.
 */
declare function addCustomMutation(mutationName: string, callback: CustomMutation): void;
export default addCustomMutation;
