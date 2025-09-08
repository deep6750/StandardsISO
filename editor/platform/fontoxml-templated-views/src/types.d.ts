import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type NodeProxy from './dependencies/NodeProxy';
/**
 * @remarks
 * The renderer provides ways to render other nodes in your document inside of an
 * object or widget.
 *
 * @see {@link configureAsObject}
 * @see {@link configureAsInlineObject}
 * @see {@link createInnerJsonMl}
 *
 * @fontosdk importable
 */
export declare type JsonMlRenderer = {
    /**
     * The HierarchyNodeId corresponding to the view in which this object or
     * widget is being rendered, if there is one. This needs to be passed along
     * in the options if you manually evaluate XPath in your object or widget
     * and that XPath uses the {@link fonto:current-hierarchy-node-id} function.
     *
     * @fontosdk
     */
    currentHierarchyNodeId: HierarchyNodeId | null;
    /**
     * @remarks
     * The createTraversalPlaceholder callback can be used to create a placeholder in
     * the JsonML for a widget or object at which the children of the current node will
     * be rendered.
     *
     * Use {@link JsonMlRenderer#createRelatedNodePlaceholder |
     * createRelatedNodePlaceholder} if you want to render a different node or set of
     * nodes.
     *
     * Please note that each node should occur at most once in the view corresponding
     * to any given {@link DocumentsHierarchyNode}.
     *
     * ```
     * import configureAsObject from 'fontoxml-families/src/configureAsObject.js';
     *
     * export default function configureSxModule (sxModule) {
     * 	configureAsObject(sxModule, 'self::container', {
     * 		createInnerJsonMl: function (sourceNode, renderer) {
     * 			return [
     * 				'div',
     * 				renderer.createTraversalPlaceholder()
     * 			];
     * 		}
     * 	});
     * }
     * ```
     *
     * @fontosdk
     *
     * @returns A placeholder JsonML text node that should be included in the JsonML returned by the widget
     * or object
     */
    createTraversalPlaceholder(): string;
    /**
     * @remarks
     * The createRelatedNodePlaceholder callback can be used to create a placeholder in
     * the JsonML for a widget or object at which the specified node will be rendered.
     *
     * Use {@link JsonMlRenderer#createTraversalPlaceholder | createTraversalPlaceholder}
     * if you want to render the children of the current node.
     *
     * Please note that each node should occur at most once in the view corresponding
     * to any given {@link DocumentsHierarchyNode}.
     *
     * For most cases, the findRelatedNodes function should be used to retrieve nodes
     * to be used for such placeholders. This way the view only needs to update when
     * those nodes change, rather than whenever something changed on the path through
     * the DOM that was taken to find those nodes.
     *
     * ```
     * import readOnlyBlueprint from 'fontoxml-blueprints/src/readOnlyBlueprint.js';
     * import configureAsObject from 'fontoxml-families/src/configureAsObject.js';
     * import evaluateXPathToNodes from 'fontoxml-selectors/src/evaluateXPathToNodes.js';
     *
     * export default function configureSxModule (sxModule) {
     * 	configureAsObject(sxModule, xq`self::widget`, {
     * 		createInnerJsonMl: function (sourceNode, renderer) {
     * 			const relatedNodes = sourceNode.findRelatedNodes(function(sourceNodeProxy) {
     * 				return evaluateXPathToNodes(xq`child::thing`, sourceNodeProxy, readOnlyBlueprint);
     * 			});
     *
     * 			if (relatedNodes.length === 0) {
     * 				return ['div', '(no things)'];
     * 			}
     *
     * 			return ['div'].concat(
     * 				relatedNodes.map(function(relatedNode) {
     * 					return renderer.createRelatedNodePlaceholder(relatedNode);
     * 				})
     * 			);
     * 		}
     * 	});
     * }
     * ```
     *
     * @fontosdk
     *
     * @param sourceNode - the node to render at the placeholder's position
     *
     * @returns A placeholder JsonML text node that should be included in the JsonML returned by the widget
     * or object
     */
    createRelatedNodePlaceholder(relatedNode: NodeProxy): string;
};
/**
 * @fontosdk importable
 */
export type { default as NodeProxy } from './dependencies/NodeProxy';
