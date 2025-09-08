import type { FontoNode, FontoRange, NodeSpec } from './types';
/**
 * @remarks
 * Find all nodes matching the given nodespec, optionally also including matching
 * descendants, instead of only top level matches.
 *
 * Refer to {@link domRangeQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param range                      -
 * @param spec                       -
 * @param includeMatchingDescendants -
 */
declare function findNodesContainedInRange<Mutability extends 'readable' | 'writable'>(range: FontoRange<Mutability>, spec?: NodeSpec<FontoNode<Mutability>>, includeMatchingDescendants?: boolean): FontoNode<Mutability>[];
/**
 * @remarks
 * DomRangeQuery provides convenience methods to work with DOM Ranges.
 *
 * In contexts where a Blueprint is available, always use {@link
 * blueprintRangeQuery} instead of this to ensure the correct state of the DOM is
 * used.
 *
 * @fontosdk importable
 */
declare const domRangeQuery: {
    /**
     * @fontosdk
     */
    findNodesContainedInRange: typeof findNodesContainedInRange;
};
export default domRangeQuery;
