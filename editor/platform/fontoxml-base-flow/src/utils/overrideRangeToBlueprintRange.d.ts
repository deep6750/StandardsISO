import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import BlueprintSelection from 'fontoxml-blueprints/src/BlueprintSelection';
import type readOnlyBlueprint from 'fontoxml-blueprints/src/readOnlyBlueprint';
import type { OverrideRange } from '../types';
/**
 * @remarks
 * Convert an {@link OverrideRange} from command/custom mutation arguments to a
 * {@link BlueprintSelection}.
 *
 * Note: for historical reasons this is named overrideRangeToBlueprintRange, even
 * though the return type is a {@link BlueprintSelection}. A {@link
 * BlueprintSelection} can be used wherever a {@link BlueprintRange} is expected.
 *
 * This can be used in a custom mutation to create a {@link BlueprintSelection} for
 * performing the mutations on, instead of the selectionRange. Be sure to also
 * update argument.overrideRange at the end of the custom mutation using {@link
 * blueprintRangeToOverrideRange}.
 *
 * ## Example usage
 *
 * ```javascript
 * var range = selectionRange;
 * if (argument.overrideRange) {
 * 	range = overrideRangeToBlueprintRange(argument.overrideRange, blueprint);
 * }
 * ```
 *
 * ## Custom mutation example
 *
 * ```javascript
 * function myCustomMutation (argument, blueprint, format, selectionRange) {
 * 	var range = selectionRange;
 * 	if (argument.overrideRange) {
 * 		range = overrideRangeToBlueprintRange(argument.overrideRange, blueprint);
 * 	}
 *
 * 	var success = performDomMutationsHere();
 *
 * 	optionallyCorrectRangeAfterMutations(range);
 *
 * 	if (success && argument.overrideRange) {
 * 		argument.overrideRange = blueprintRangeToOverrideRange(range).
 * 	}
 *
 * 	return success ? CustomMutationResult.ok() : CustomMutationResult.notAllowed();
 * }
 * ```
 *
 * @fontosdk
 *
 * @param overrideRange - A override range object to containing nodeIds and offsets
 * @param blueprint     - The blueprint in which to consider the range
 *
 * @returns The blueprint selection based on the OverrideRange
 */
export default function overrideRangeToBlueprintRange(overrideRange: OverrideRange, blueprint: Blueprint | typeof readOnlyBlueprint): BlueprintSelection;
