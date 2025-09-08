import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Attempt to wrap a range under a given node by placing the range contents under
 * the wrapperElement
 *
 * @fontosdk
 *
 * @param rangeToWrap    - The range to wrap with the element
 * @param wrapperElement - The element to wrap under
 * @param wrapUnderNode  - The maximum node to split to wrap the element under
 * @param blueprint      - The blueprint to execute the wrap in
 * @param format         - The format to use for detecting splittable nodes and validating the outcome
 *
 * @returns Wether the contents of the range could be wrapped
 */
export default function wrapInMultipleElements(rangeToWrap: BlueprintRange, wrapperElement: FontoElementNode, wrapUnderNode: FontoNode | null, blueprint: Blueprint, format: Format): boolean;
