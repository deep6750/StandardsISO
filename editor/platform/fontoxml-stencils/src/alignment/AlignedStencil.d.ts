import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
/**
 * @remarks
 * Aligned stencils can be created using the functions on {@link Stencil}
 *
 * @fontosdk
 */
declare class AlignedStencil {
    private constructor();
    /**
     * @remarks
     * Holds the root of this stencil
     *
     * @fontosdk
     */
    readonly dom: FontoNode;
    /**
     * @remarks
     * Get a captured range.
     *
     * @fontosdk
     *
     * @param startGapId - The id of the gap to serve as the start of the range
     * @param endGapId   - The id of the gap to serve as the end of the range
     */
    getRange(startGapId: string, endGapId: string): BlueprintRange;
    /**
     * @remarks
     * Get the contents of a given gap
     *
     * @fontosdk
     *
     * @param gapId - The id of the gap
     *
     * @returns The contents of the gap, what is returned wil vary based on how the gap was parameterized
     */
    getValue(gapId: string): BlueprintPosition | FontoNode | FontoNode[] | string;
    /**
     * @remarks
     * Set the contents of a gap
     *
     * @fontosdk
     *
     * @throws {@link Error}
     * Gap type mismatch When the type of the value mismatches the type of the gap This
     * wil occur when the stencil won't match the outcome of the mutation
     *
     * @param gapId - The id of the gap to fill
     * @param value - The new contents of the gap
     */
    setValue(gapId: string, value: FontoNode | FontoNode[] | string | null): void;
}
export default AlignedStencil;
