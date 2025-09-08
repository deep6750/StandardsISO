import type { FontoNode, NodeSpec } from 'fontoxml-dom-utils/src/types';
import type BlueprintRange from './BlueprintRange';
import type { IDomFacade } from './types';
/**
 * @remarks
 * Find all nodes matching the given nodespec, optionally also including matching
 * descendants, instead of only top level matches.
 *
 * Refer to {@link blueprintRangeQuery} for more information on how to import and
 * use this function.
 *
 * @fontosdk
 *
 * @param blueprint                  -
 * @param range                      -
 * @param spec                       -
 * @param includeMatchingDescendants -
 */
declare function findNodesContainedInRange(blueprint: IDomFacade, range: {
    /**
     * @fontosdk
     */
    startContainer: FontoNode;
    /**
     * @fontosdk
     */
    startOffset: number;
    /**
     * @fontosdk
     */
    endContainer: FontoNode;
    /**
     * @fontosdk
     */
    endOffset: number;
}, spec?: NodeSpec, includeMatchingDescendants?: boolean): FontoNode[];
/**
 * @remarks
 * Find all nodes matching the given nodespec, optionally also including matching
 * descendants, instead of only top level matches. Also matches nodes that are
 * only partially contained by the range.
 *
 * Refer to {@link blueprintRangeQuery} for more information on how to import and
 * use this function.
 *
 * @fontosdk
 *
 * @param blueprint                  -
 * @param range                      -
 * @param spec                       -
 * @param includeMatchingDescendants -
 */
declare function findNodesPartiallyInRange(blueprint: IDomFacade, range: {
    /**
     * @fontosdk
     */
    startContainer: FontoNode;
    /**
     * @fontosdk
     */
    startOffset: number;
    /**
     * @fontosdk
     */
    endContainer: FontoNode;
    /**
     * @fontosdk
     */
    endOffset: number;
}, spec?: NodeSpec, includeCommonAncestorAncestors?: boolean): FontoNode[];
/**
 * @remarks
 * Returns the intersection of the given range with the contents of the given node.
 *
 * @param blueprint   - The blueprint in which to consider the situation
 * @param range       - The range to intersect
 * @param node        - The node to intersect with
 * @param resultRange - The resulting range. If not passed, a new range will be created.
 *
 * @fontosdk
 *
 * @returns A range contained within both the input range and the node, or null if the given range does
 * not intersect the node.
 */
declare function getIntersectionWithNodeContents(blueprint: IDomFacade, range: BlueprintRange, node: FontoNode, resultRange?: BlueprintRange | null): BlueprintRange | null;
/**
 * @remarks
 * BlueprintRangeQuery provides convenience methods to work with DOM Ranges.
 *
 * In contexts where a Blueprint is available, always use this instead of {@link
 * domRangeQuery} to ensure the correct state of the DOM is used.
 *
 * @fontosdk importable
 */
declare const blueprintRangeQuery: {
    /**
     * @fontosdk
     */
    findNodesContainedInRange: typeof findNodesContainedInRange;
    /**
     * @fontosdk
     */
    findNodesPartiallyInRange: typeof findNodesPartiallyInRange;
    /**
     * @fontosdk
     */
    getIntersectionWithNodeContents: typeof getIntersectionWithNodeContents;
};
export default blueprintRangeQuery;
