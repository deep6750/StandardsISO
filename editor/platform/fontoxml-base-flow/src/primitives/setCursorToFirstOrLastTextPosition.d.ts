import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Sets the given range to the first or last position in contextNode where text can
 * be inserted.
 *
 * Clears selection when there is no such valid position in the given node.
 *
 * @fontosdk
 *
 * @param range       - The range to change
 * @param contextNode - The node to place the selection in
 * @param blueprint   - The blueprint to use for current relations
 * @param format      - The format holding the rules of valid selection positions
 * @param isBackwards - Whether to start searching from the end or from the start
 *
 * @returns Clears selection when there is no such valid position in the given
 * node and always returns true
 */
declare function setCursorToFirstOrLastTextPosition(range: BlueprintRange, contextNode: FontoNode, blueprint: Blueprint, format: Format, isBackwards: boolean): boolean;
export default setCursorToFirstOrLastTextPosition;
