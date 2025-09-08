import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type Blueprint from '../Blueprint';
import type BlueprintPosition from '../BlueprintPosition';
/**
 * @remarks
 * Places the contents of the given range under the given element. Splits the start
 * / end if needed. Does not validate and does not hold any restrictions into
 * account.
 *
 * Unsafe, do not use directly. The "unsafe" part in this function only refers to
 * the fact that the function does not do any validation, in contrast to primitives
 * that always guarantee a schema-valid result on an unmodified blueprint.
 *
 * @fontosdk
 *
 * @param wrapperParent         - The parent which nodes to ultimately wrap
 * @param wrappingStartPosition - Where to start wrapping
 * @param wrappingEndPosition   - Where to stop wrapping
 * @param wrapperElement        - The element / documentFragment to wrap under
 * @param blueprint             - The blueprint in which to consider the wrap
 * @param referenceNode         - The node before which to place the nodes, or null to place the nodes
 *                                at the end of wrapperElement
 */
export default function unsafeWrapInSingleElement(wrapperParent: FontoNode, wrappingStartPosition: BlueprintPosition, wrappingEndPosition: BlueprintPosition, wrapperElement: FontoNode, blueprint: Blueprint, referenceNode: FontoNode | null): void;
