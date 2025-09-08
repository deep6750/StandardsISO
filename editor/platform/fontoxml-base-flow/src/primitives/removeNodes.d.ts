import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Attempts to remove the given nodes from the dom.
 *
 * @fontosdk
 *
 * @param nodes        - The nodes to remove
 * @param blueprint    - The Blueprint in which to apply the operation
 * @param format       - The Format for the document
 * @param validateOnly - Whether to use validation or synthesis after the removal. By default,
 *                       synthesis is used. It should be noted that this may restore the deleted node
 *                       in some cases.
 *
 * @returns Whether the operation was successful
 */
export default function removeNodes(nodes: FontoNode[], blueprint: Blueprint, _format: Format, _validateOnly?: boolean): boolean;
