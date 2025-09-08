import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Replaces the given elements with their child nodes and ensures the result is
 * valid afterwards using synthesis.
 *
 * @fontosdk
 *
 * @param elementsToCollapse - The element nodes to collapse
 * @param blueprint          - The blueprint in which to consider the nodes and perform the mutations.
 * @param _format            - The format used to validate the result
 *
 * @returns Whether the collapse was successful.
 */
export default function collapseElements(elementsToCollapse: FontoElementNode[], blueprint: Blueprint, _format: Format): boolean;
