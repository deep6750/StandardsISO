import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
import type { StencilJsonMl, StencilModel } from 'fontoxml-stencils/src/types';
/**
 * @remarks
 * Apply the given model to the given node, using the provided stencil.
 *
 * @fontosdk
 *
 * @param contextNode   -
 * @param stencilJsonMl -
 * @param model         -
 * @param blueprint     - not compatible with ReadOnlyBlueprint
 * @param _format       -
 */
export default function applyModelUsingStencil(contextNode: FontoNode, stencilJsonMl: StencilJsonMl, model: StencilModel, blueprint: Blueprint, _format: Format): boolean;
