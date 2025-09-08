import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Attempts to wrap the content of the given range in the given element.
 *
 * @fontosdk
 *
 * @param rangeToWrap    - The range to wrap
 * @param wrapperElement - The element in which to wrap, should be empty
 * @param wrapUnderNode  - If not null, the wrapping will not be applied above this node
 * @param blueprint      - The blueprint in which to perform the operation
 * @param format         - The format used to validate the resul
 * @param referenceNode  - The node before which to place the nodes, or null to place the nodes at the
 *                         end of wrapperElement
 *
 * @returns Whether the operation was successful
 */
export default function wrapInSingleElement(rangeToWrap: BlueprintRange, wrapperElement: FontoElementNode, wrapUnderNode: FontoNode | null, blueprint: Blueprint, format: Format, referenceNode?: FontoNode | null): boolean;
