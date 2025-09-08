import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Inserts a node horizontally, preferring positions after the given one.
 *
 * Given a position at the start of parentNode O;
 *
 * - with a certain childList;
 * - and a childNode X;
 * - and a schema: `(A (X){0.1} B)` (meaning: A, then optionally X, then B);
 *
 * And Node O being:
 * ```
 *    O
 *   / \
 *    A   B
 * ```
 *
 * The following attempt will be made:
 *
 * ```
 *      O
 *    / | \
 *   X  A  B
 * ```
 *
 * This will fail, the next attempt will be:
 *
 * ```
 *      O
 *    / | \
 *   A  X  B
 * ```
 *
 * This is valid, true will be returned.
 *
 * @fontosdk
 *
 * @param position     - The position to start the search for a position to insert the node
 * @param node         - The node to insert.
 * @param blueprint    - The blueprint in which the mutation will be executed
 * @param _format      - The format to use to validate the outcome of each attempt at insertion
 * @param allowedRange - The range at which the insert may happen. If the range would be exceeded, no
 *                       insert would happen. Default to anywhere under the node The range should
 *                       reside directly under the position.container
 *
 * @returns The result of the operation.
 */
export default function insertNodeHorizontal(position: BlueprintPosition, node: FontoNode, blueprint: Blueprint, _format: Format, allowedRange?: BlueprintRange): boolean;
