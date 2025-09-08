import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Delete `count` characters from the characterData from the given position in the
 * direction specified. If the operation would result in unbalanced surrogate
 * pairs, the other part is removed as well. Count and position.offset are in
 * characters, not code points.
 *
 * @fontosdk
 *
 * @param position        - The position at which to start removing
 * @param isForwards      - The direction to remove in
 * @param blueprint       - The blueprint to consider the removal in
 * @param count           - The minimum number of characters to remove
 * @param _format         - The format to use for accessing sx configuration
 * @param removalPosition - Indicates the place where text has been removed, could differ from the
 *                          inputted position as the surrogate pairs are removed by the pair
 *
 * @returns The success of the removal
 */
export default function deleteCharacterData(position: BlueprintPosition, isForwards: boolean, blueprint: Blueprint, count: number, _format: Format, removalPosition: BlueprintPosition): boolean;
