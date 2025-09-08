import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Returns a copy of the given range. If the given range is collapsed and in the
 * middle of a word, the copy will be expanded to surround the complete word. If
 * the given range was not collapsed or bordered on whitespace, the returned range
 * will be the same as the input (but still a copy).
 *
 * @fontosdk
 *
 * @param range         - The input range
 * @param blueprint     - The blueprint in which to consider the range
 * @param format        - The format
 * @param allowWordEdge - True if positions on word edges are allowed
 *
 * @returns The resulting range
 */
export default function expandRangeToSurroundingWord(range: BlueprintRange, blueprint: Blueprint, format: Format, allowWordEdge?: boolean): BlueprintRange;
