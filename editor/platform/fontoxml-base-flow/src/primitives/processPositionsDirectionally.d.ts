import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Implements traversal in the given direction, using the supplied set of behaviors
 * to handle each action performed by the delete in specific situations.
 *
 * @fontosdk
 *
 * @param position       - The position from where to start deleting
 * @param isForwards     - The direction to delete in
 * @param blueprint      - The blueprint to delete in
 * @param handlers       -
 * @param format         - The Format to use
 * @param resultingRange - The range to edit if a handle decides to change the range
 *
 * @returns Whether the deletion was successful
 */
export default function processPositionsDirectionally(position: BlueprintPosition, isForwards: boolean, blueprint: Blueprint, handlers: ((position: BlueprintPosition, isForwards: boolean, blueprint: Blueprint, stop: (isDone: boolean) => void, format: Format, resultingRange: BlueprintRange) => void)[], format: Format, resultingRange: BlueprintRange): boolean;
