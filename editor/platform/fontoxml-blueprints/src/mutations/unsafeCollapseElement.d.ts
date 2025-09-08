import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type Blueprint from '../Blueprint';
/**
 * @remarks
 * Collapses the given element (i.e., replaces it with its children) without
 * validation.
 *
 * Should not be used directly. The "unsafe" part in this function only refers to
 * the fact that the function does not do any validation, in contrast to primitives
 * that always guarantee a schema-valid result on an unmodified blueprint.
 *
 * @fontosdk
 *
 * @param parentNode        - Parent node to collapse into, should be the element's direct parent.
 * @param elementToCollapse - The element to collapse
 * @param blueprint         - The blueprint in which to perform the operation
 */
export default function unsafeCollapseElement(parentNode: FontoNode, elementToCollapse: FontoNode, blueprint: Blueprint): void;
