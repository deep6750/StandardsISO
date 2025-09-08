import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Registers an XPath function which can be used to accumulate values.
 *
 * We recommend this to be done in the `configureSxModule.js` of a package, this
 * allows XQuery modules to use an attribute index. If you instead add the reducer
 * in the `install.js` it will be loaded later making it unavailable in XQuery
 * modules.
 *
 * The accumulated value of the current node matching the `selector` can be
 * retrieved using the XPath function which is registered with the provided
 * `reducerFunctionNamespaceURI` and `reducerFunctionLocalName`.
 *
 * The provided `callbackFunctionNamespaceURI` and `callbackFunctionLocalName` will
 * be used to calculate the accumulated value of a node. This function needs to be
 * registered and allows you to determine how a value should be calculated based on
 * the previous and its relation to it. The function must match the following
 * signature:
 *
 * ```xqm
 * declare function app:myReducerForSectionNumbering(
 * 	$previousAccumulator as item()*,
 * 	$relType as xs:string,
 * 	$node as node(),
 * 	$isUnloaded as xs:boolean
 * ) as item()* {
 * 	(: Compute a new accumulator value for $node :)
 * }
 * ```
 *
 * It has the following arguments:
 *
 * - `$previousAccumulator as item()*` The accumulated value of the previous node.
 *   Meaning the type of `item()*` will be of the same type as we return as it is
 *   the value this function returned for the previous node.
 * - `$relType as xs:string` Indicates the relation between the previous and the
 *   current matched `$node`. To determine the relation we take both the DOM and
 *   documents hierarchy into account. This will be one of the following values:
 *   `"first"`, `"parent"`, or `"sibling"`.
 *   - `"first"` The `$node` is the first one which matches.
 *   - `"parent"` The `$node` is a descendant of the previous node.
 *   - `"sibling"` The `$node` is a sibling of the previous node.
 * - `$node as node()` The current node which matched the `selector`.
 * - `$isUnloaded as xs:boolean` This argument is true when the selector does not
 *   match the source node and the document we need to check is unloaded. In this
 *   case `$node` will be the source node referencing the unloaded document. You
 *   can potentially use the source node to generate the correct numbering.
 *
 * Every reducer counts based on a traversal that considers the loaded documents in
 * the context of the {@link DocumentsHierarchy}. Essentially, this traversal walks
 * a single tree constructed by replacing each node of the documents hierarchy with
 * the corresponding target node, and adding the hierarchy node's children after
 * that target node's DOM children. Any DOM descendant of such a target node that
 * is itself directly referenced by one or more hierarchy nodes, either as the
 * source node or as the target of the {@link DocumentReference}, is only
 * considered in the position(s) defined by those hierarchy nodes and not as part
 * of this ancestor target's subtree. Conversely, any element that is not directly
 * referenced by the hierarchy ends up being considered as as descendant of the
 * closest ancestor DOM node that is referenced.
 *
 * The resulting tree is then reduced to only those nodes matching the given
 * selector. Finally, the reducer traverses this reduced tree backwards from the
 * node on which the reducer is computed, through all preceding siblings and
 * ancestors. This traversal never moves to descendants, which allows reducers to
 * be used both for computing hierarchical numbering if matching nodes are nested
 * and for flat numbering if they are not. See {@link
 * fonto-documentation/docs/customize/numbering.xml | Create a numbering for nodes}
 * for examples.
 *
 * Note that this traversal does not take {@link configureAsRemoved} into account.
 * In cases where certain nodes should not be counted, possibly based on some
 * ancestor, the selector should be written to take this into account. For
 * instance, to only count tables that are not in a `<div class="hidden">`, use a
 * selector like `self::table[not(ancestor::div[@class = "hidden"])]`.
 *
 * @fontosdk importable
 *
 * @param reducerFunctionNamespaceURI  - The namespace URI of the reducer function.
 * @param reducerFunctionLocalName     - The local name of the reducer function.
 * @param selector                     - The selector indicating which elements to accumulate.
 * @param callbackFunctionNamespaceURI - The namespace URI of the callback function.
 * @param callbackFunctionLocalName    - The local name of the callback function.
 */
export default function addReducer(reducerFunctionNamespaceURI: string, reducerFunctionLocalName: string, selector: XPathTest | XQExpression, callbackFunctionNamespaceURI: string, callbackFunctionLocalName: string): void;
