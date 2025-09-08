import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Ensures the cursor is in a valid position according to CVK configuration, by
 * moving it in the given direction until a valid position is found.
 *
 * Returns false if no valid position could be reached.
 *
 * Non-collapsed selections are always considered valid and result in true without
 * any adjustments being made.
 *
 * @fontosdk
 *
 * @param blueprint      -
 * @param format         -
 * @param isForwards     -
 * @param resultingRange -
 */
export default function ensureValidSelection(blueprint: Blueprint, format: Format, isForwards: boolean, resultingRange: BlueprintRange): boolean;
