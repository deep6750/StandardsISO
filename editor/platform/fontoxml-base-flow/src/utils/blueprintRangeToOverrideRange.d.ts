import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type BlueprintSelection from 'fontoxml-blueprints/src/BlueprintSelection';
import type { FontoRange } from 'fontoxml-dom-utils/src/types';
import type { OverrideRange } from '../types';
/**
 * @remarks
 * Convert a BlueprintRange from a command/mutation to a {@link OverrideRange} for
 * the arguments.
 *
 * This can be used in a command/custom mutation to make a {@link OverrideRange}
 * object for passing along in the argument to the next step in an operation. Make
 * sure to do this at the very end, after any and all mutations have been done. To
 * convert a overrideRange to a {@link BlueprintRange} see {@link
 * overrideRangeToBlueprintRange}.
 *
 * This function accepts a Range, BlueprintRange or BlueprintSelection. Ranges and
 * BlueprintRanges are considered to always be forwards oriented. An empty
 * BlueprintRange or BlueprintSelection is not supported and yields undefined
 * results.
 *
 * ## Example usage
 *
 * ```javascript
 * if (argument.overrideRange) {
 * 	argument.overrideRange = blueprintRangeToOverrideRange(range).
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
 * @param blueprintRangeOrSelection - A Range, BlueprintRange or BlueprintSelection from which to
 *                                    create a OverrideRange
 *
 * @returns The OverrideRange based on the given range or selection
 */
export default function blueprintRangeToOverrideRange(blueprintRangeOrSelection: BlueprintRange | BlueprintSelection | FontoRange): OverrideRange;
