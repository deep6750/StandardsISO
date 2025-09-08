/**
 * @remarks
 * Represents the result of a custom mutation.
 *
 * @see {@link addCustomMutation}
 *
 * @fontosdk importable
 */
declare class CustomMutationResult {
    private constructor();
    /**
     * @remarks
     * Set the active property of the operation using this custom mutation.
     *
     * @see {@link OperationState}
     *
     * @fontosdk
     *
     * @param isActive -
     *
     * @returns this, for chaining
     */
    setActive(isActive?: boolean): CustomMutationResult;
    /**
     * @remarks
     * Indicates the custom mutation can not be applied in the current situation.
     *
     * Any changes made to the blueprint or selection will be ignored.
     *
     * @fontosdk
     *
     * @returns A disabled custom mutation result
     */
    static notAllowed(): CustomMutationResult;
    /**
     * @remarks
     * Indicates the changes in the blueprint and/or selection should be applied to the
     * document, provided the result is valid.
     *
     * @fontosdk
     *
     * @returns An enabled custom mutation result
     */
    static ok(): CustomMutationResult;
}
export default CustomMutationResult;
