import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
/**
 * @remarks
 * Register a function to modify any XML nodes pasted from Fonto before they are
 * included in the document.
 *
 * This function is used when pasting any content that was copied either from Fonto
 * or from anything that outputs HTML, such as the browser or other text editors
 * such as Microsoft Word or LibreOffice Writer. The function is called with the
 * outermost nodes of the content being pasted, as well as a Blueprint in which the
 * nodes may be modified. It should return an array consisting of those outermost
 * nodes that should be included in the document.
 *
 * @example
 * ```
 * // This filter removes any descendant of pasted nodes that is called `unwantedNode`
 * registerPastedNodesFilter((nodes, blueprint) => {
 * 	nodes.forEach(node =>
 * 		evaluateXPathToNodes('descendant::unwantedNode', blueprint).forEach(unwantedNode =>
 * 			blueprint.removeChild(blueprint.getParentNode(unwantedNode), unwantedNode)
 * 		)
 * 	);
 *  return nodes.filter(node => node.nodeName !== unwantedNode);
 * });
 *
 * ```
 *
 * @fontosdk importable
 *
 * @param filterPastedNodes - Callback that can remove nodes or edit them
 */
export default function registerPastedNodesFilter(filterPastedNodes: (nodes: FontoNode[], blueprint: Blueprint) => FontoNode[]): void;
