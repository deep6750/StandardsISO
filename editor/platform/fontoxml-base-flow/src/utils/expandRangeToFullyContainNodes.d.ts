import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @fontosdk
 */
declare type ExpandRangeToFullyContainNodesOptions = {
    /**
     * Indicates whether to only expand the range, or also allow shrinking.
     *
     * @fontosdk
     */
    onlyExpand?: boolean;
};
/**
 * @remarks
 * Move the start and end of the range towards containerNode, as much as possible.
 * This can be used to 'extend' the range to contain as much element boundaries as
 * possible.
 *
 * @fontosdk
 *
 * @param selectionRange     - The starting range, will be mutated.
 * @param blueprint          -
 * @param format             -
 * @param containerNode      - The maximum node to extend the selection to. The selection will _never_
 *                             fully contain this node.
 * @param options            -
 */
export default function expandRangeToFullyContainNodes(selectionRange: BlueprintRange, blueprint: Blueprint, format: Format, containerNode: FontoNode, options?: ExpandRangeToFullyContainNodesOptions): void;
export {};
