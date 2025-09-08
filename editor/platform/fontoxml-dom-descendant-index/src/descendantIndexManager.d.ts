import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { DescendantIndexDescendantsChangedCallbackOptions } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link descendantIndexManager} instance
 * directly.
 *
 * Provides a way to retrieve a list of all descendants of a node matching a given
 * selector.
 *
 * @fontosdk
 */
declare class DescendantIndexManager {
    private constructor();
    /**
     * @remarks
     * Returns an array of descendants of the given node matching the selector.
     *
     * This list of nodes is sorted by the order in the DOM. It is also not recursive,
     * meaning that descendants of nodes matching the selector will not be indexed. If
     * you need to index these nodes, use getIndexedDescendants recursively.
     *
     * Calling this will start monitoring the results for changes. Use {@link
     * DescendantIndexManager#addDescendantsChangedCallback} to be notified when the
     * results change.
     *
     * This method is optimized for descendant queries. Accessing nodes outside the
     * subtree specified by containerNode is not supported and may yield unexpected
     * results. For more general XPath expressions, consider using {@link
     * IndexManager#observeQueryResults} instead.
     *
     * @fontosdk
     *
     * @param containerNode - The node under which to run the query
     * @param itemSelector  - {@link XPathTest} or {@link XQExpression} determining the nodes to be returned
     *
     * @returns The descendants of the containerNode matching the itemSelector
     */
    getIndexedDescendants(containerNode: FontoNode, itemSelector: XPathTest | XQExpression): FontoNode[];
    /**
     * @remarks
     * Add a callback for changes of descendants of the container matching the
     * itemSelector.
     *
     * Use {@link DescendantIndexManager#getIndexedDescendants} to obtain the indexed
     * nodes when the callback is invoked.
     *
     * This method is optimized for descendant queries. Accessing nodes outside the
     * subtree specified by containerNode is not supported and may yield unexpected
     * results. For more general XPath expressions, consider using {@link
     * IndexManager#observeQueryResults} instead.
     *
     * @fontosdk
     *
     * @param containerNode         - The id of the container to index the container for.
     * @param itemSelector          - {@link XPathTest} or {@link XQExpression} determining the nodes to be returned
     * @param callBack              - the callback which will be executed when the items change.
     * @param options               - Extra options to further define when to call the callback.
     *
     * @returns Removal function of the callback
     */
    addDescendantsChangedCallback(containerNode: FontoNode, itemSelector: XPathTest | XQExpression, callBack: () => void, options?: DescendantIndexDescendantsChangedCallbackOptions): () => void;
}
/**
 * @remarks
 * Provides a way to retrieve a list of all descendants of a node matching a given
 * selector.
 *
 * Please see {@link DescendantIndexManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const descendantIndexManager: DescendantIndexManager;
export default descendantIndexManager;
