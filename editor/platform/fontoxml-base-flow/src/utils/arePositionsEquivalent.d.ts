import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * In our flow, two or more positions can be equivalent.
 *
 * Example:
 *
 * ```
 *    O
 *   / \
 *  A   B
 *     / \
 *    C   D
 *
 * ```
 *
 * In this figure, it should be obvious that the position before C, is the same as
 * the position before B. This is because in flow, the selection of a whole element
 * can be interpreted as the selection of its contents
 *
 * Equivalence is symmetrical, before C ≈ before B and before B ≈ before C
 *
 * This procedure is destructive on given positions
 *
 * @fontosdk
 *
 * @param positionA - The first position to compare
 * @param positionB - The second position to compare
 * @param blueprint - The blueprint
 * @param format    - The format to use for retrieving metadata
 *
 * @returns Whether the positions are equivalent
 */
export default function arePositionsEquivalent(positionA: BlueprintPosition, positionB: BlueprintPosition, blueprint: IDomFacade, format: Format): boolean;
