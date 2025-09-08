import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type AlignedStencil from './alignment/AlignedStencil';
import type { StencilModel } from './types';
/**
 * @remarks
 * Write a model to an aligned stencil.
 *
 * Refer to {@link modelBinder} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param alignedStencil - The stencil to write to
 * @param model          - The model to read from
 */
declare function syncModelToStencil(alignedStencil: AlignedStencil, boundModel: StencilModel): void;
/**
 * @remarks
 * Write a model to an aligned stencil
 *
 * Refer to {@link modelBinder} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param alignedStencil - The stencil to read from
 * @param model          - The model to write to. This object is mutated by this function
 */
declare function syncStencilToModel(alignedStencil: AlignedStencil, boundModel: StencilModel): void;
/**
 * @remarks
 * Get the selectionRange prefered by the stencil, if any. It does this using the
 * selection.start / selection.end gaps
 *
 * Refer to {@link modelBinder} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param alignedStencil - The stencil to get the range from
 *
 * @returns The given range, or null if none found
 */
declare function getSelectionRange(alignedStencil: AlignedStencil): BlueprintRange;
/**
 * @remarks
 * The modelBinder provides various functions which can help with syncing between
 * models and aligned stencils
 *
 * @fontosdk importable
 */
declare const modelBinder: {
    /**
     * @fontosdk
     */
    syncModelToStencil: typeof syncModelToStencil;
    /**
     * @fontosdk
     */
    syncStencilToModel: typeof syncStencilToModel;
    /**
     * @fontosdk
     */
    getSelectionRange: typeof getSelectionRange;
};
export default modelBinder;
