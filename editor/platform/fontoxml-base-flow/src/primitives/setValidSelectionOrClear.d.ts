import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintSelection from 'fontoxml-blueprints/src/BlueprintSelection';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Helper function to try and move the selection to valid position, if it is unable
 * to find a valid position then clear selection.
 *
 * Using this function is usually not necessary, as all operations will call
 * this automatically.
 *
 * @fontosdk
 *
 * @param blueprint          -
 * @param format             -
 * @param isForwards         -
 * @param blueprintSelection -
 */
export default function setValidSelectionOrClear(blueprint: Blueprint, format: Format, isForwards: boolean, blueprintSelection: BlueprintSelection): void;
