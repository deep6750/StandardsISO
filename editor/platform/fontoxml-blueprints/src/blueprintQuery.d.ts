import type { FontoDocumentNode, FontoNode, NodeSpec } from 'fontoxml-dom-utils/src/types';
import type { IDomFacade } from './types';
/**
 * @remarks
 * Get the document related to this node.
 *
 * Contrary to Node's ownerDocument property, this will return the document itself
 * if a document is passed.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint in which to consider the nodes
 * @param node      - The node to evaluate
 *
 * @returns The documentNode related to this node
 */
declare function getDocumentNode(blueprint: IDomFacade, node: FontoNode): FontoDocumentNode;
/**
 * @remarks
 * Get the length of the node, works with characterData and elements
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint to use for retrieving the length
 * @param node      - The node which length to compute
 *
 * @returns The length of the node
 */
declare function getNodeLength(blueprint: IDomFacade, node: FontoNode): number;
/**
 * @remarks
 * Get the index of this node in the childNodes of the parent.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint to consider when evaluating relations for nodes
 * @param childNode - The childNode to get the index of.
 *
 * @returns The index of the given node in the childNodes of the parent.
 */
declare function getParentChildIndex(blueprint: IDomFacade, childNode: FontoNode): number;
/**
 * @remarks
 * Get whether a node is contained in a document.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint to evaluate the relations in
 * @param node      - The node which to check
 *
 * @returns Whether the node is contained in a document
 */
declare function isInDocument(blueprint: IDomFacade, node: FontoNode): boolean;
/**
 * @remarks
 * Returns whether the given ancestor is or contains the given descendant in the
 * given blueprint.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint  - The blueprint in which to consider the nodes
 * @param ancestor   - The node thought to be the ancestor
 * @param descendant - The node thought to be the descendant
 *
 * @returns Whether ancestor is equal to or an ancestor of descendant in the blueprint.
 */
declare function contains(blueprint: IDomFacade, ancestor: FontoNode, descendant: FontoNode): boolean;
/**
 * @remarks
 * Get a child at the given offset
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint  - The blueprint to use for traversing the Dom
 * @param parentNode - The node which child to lookup
 * @param offset     - The offset at which to return the node
 *
 * @returns The node under the parentNode at the given offset
 */
declare function getChildAt(blueprint: IDomFacade, parentNode: FontoNode, offset: number): FontoNode | null;
/**
 * @remarks
 * Get all children matching the spec
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint to use for traversing the Dom
 * @param node      - The node which children to lookup
 * @param spec      - Node specification, as accepted by fontoxml-dom-utils' createNodeFilter.
 *
 * @returns The nodes under the parentNode at matching the spec
 */
declare function findChildren(blueprint: IDomFacade, node: FontoNode, spec: NodeSpec): FontoNode[];
/**
 * @remarks
 * Find all ancestors of the given node in the given blueprint
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint to consider relations in
 * @param node      - The node to find all ancestors of
 * @param inclusive - Return the node itself too?
 *
 * @returns All of the ancestors of the given node
 */
declare function findAllAncestors(blueprint: IDomFacade, node: FontoNode, inclusive: boolean): FontoNode[];
/**
 * @remarks
 * Finds the closest inclusive ancestor of node that matches the given spec.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - Blueprint in which to consider the node
 * @param node      - The node to find an ancestor of
 * @param spec      - Node specification, as accepted by fontoxml-dom-utils' createNodeFilter.
 *
 * @returns The ancestor matching spec, or null if no such ancestor exists.
 */
declare function findClosestAncestor(blueprint: IDomFacade, node: FontoNode, spec: NodeSpec): FontoNode | null;
/**
 * @remarks
 * Find the common ancestor of the two nodes in the given blueprint. The common
 * ancestor is the deepest node containing both nodes.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint in which to consider the nodes
 * @param node1     - First node
 * @param node2     - Second node
 *
 * @returns The common ancestor, or null if the nodes are in separate trees.
 */
declare function findCommonAncestor(blueprint: IDomFacade, node1: FontoNode, node2: FontoNode): FontoNode | null;
/**
 * @remarks
 * Returns the non-inclusive descendants of the given node matching the given spec.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint   - The blueprint in which to consider the nodes
 * @param parentNode  - The parent node under which to search
 * @param spec        - Node specification, as accepted by fontoxml-dom-utils' createNodeFilter.
 * @param isRecursive - Whether to continue the search under matching nodes Defaults to false, meaning
 *                      only top-level matches are returned.
 *
 * @returns The matching descendants of parentNode
 */
declare function findDescendants(blueprint: IDomFacade, parentNode: FontoNode, spec: NodeSpec, isRecursive?: boolean): FontoNode[];
/**
 * @remarks
 * Returns the first child-element of node which match the given spec
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint in which to consider the nodes
 * @param node      - The parentNode under which to look
 * @param spec      - Node specification, as accepted by fontoxml-dom-utils' createNodeFilter.
 *
 * @returns The first childNode matching the spec
 */
declare function findChild(blueprint: IDomFacade, node: FontoNode, spec: NodeSpec): FontoNode | null;
/**
 * @remarks
 * Gets the next sibling of the given node which matches the given spec
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint in which to consider the nodes
 * @param node      - The node to start looking from
 * @param spec      - Node specification, as accepted by fontoxml-dom-utils' createNodeFilter.
 *
 * @returns The first sibling matching the spec
 */
declare function findNextSibling(blueprint: IDomFacade, node: FontoNode, spec: NodeSpec): FontoNode | null;
/**
 * @remarks
 * Gets the previous sibling of the given node which matches the given spec
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint in which to consider the nodes
 * @param node      - The node to start looking from
 * @param spec      - Node specification, as accepted by fontoxml-dom-utils' createNodeFilter.
 *
 * @returns The first sibling matching the spec
 */
declare function findPreviousSibling(blueprint: IDomFacade, node: FontoNode, spec: NodeSpec): FontoNode | null;
/**
 * @remarks
 * Compares the given positions w.r.t. document order in this state
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint      - The blueprint in which to consider the nodes
 * @param parentNode1    - The parent of the first position
 * @param referenceNode1 - The next sibling of the first position
 * @param parentNode2    - The parent of the second position
 * @param referenceNode2 - The next sibling of the second position
 *
 * @returns Returns 0 if the nodes are equal, -1 if the first node precedes the
 * second, 1 if the second node precedes the first, and undefined if the given
 * nodes exist in different trees.
 */
declare function comparePositions(blueprint: IDomFacade, parentNode1: FontoNode, referenceNode1: FontoNode | null, parentNode2: FontoNode, referenceNode2: FontoNode | null): -1 | 0 | 1 | undefined;
/**
 * @remarks
 * Compares the given positions in container + offset notation w.r.t. document
 * order in this state.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint      - The blueprint in which to consider the nodes
 * @param containerNode1 - Container for the first position
 * @param offset1        - Offset of the first position
 * @param containerNode2 - Container for the second position
 * @param offset2        - Offset of the second position
 *
 * @returns Returns 0 if the nodes are equal, -1 if the first node precedes the
 * second, 1 if the second node precedes the first, and undefined if the given
 * nodes exist in different trees.
 */
declare function compareOffsetPositions(blueprint: IDomFacade, containerNode1: FontoNode, offset1: number, containerNode2: FontoNode, offset2: number): -1 | 0 | 1 | undefined;
/**
 * @remarks
 * Compares the positions of the given nodes in dom order, with ancestors ordered
 * before their descendants.
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint in which to consider the nodes
 * @param node1     - The first node
 * @param node2     - The second node
 *
 * @returns Returns 0 if the nodes are equal, -1 if the first node precedes the
 * second, 1 if the second node precedes the first, and undefined if the given
 * nodes exist in different trees.
 */
declare function compareNodePositions(blueprint: IDomFacade, node1: FontoNode, node2: FontoNode): -1 | 0 | 1 | undefined;
/**
 * @remarks
 * Get the full textcontent of a single node by appending the contents of all
 * textNodes under the node
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * Consider using {@link fonto:curated-text-in-node | fonto:curated-text-in-node()}
 * instead. This XPath function will also resolve content inclusion, omit
 * removed elements etcetera.
 *
 * @fontosdk
 *
 * @param blueprint - The blueprint in which to consider the node
 * @param node      - The node which dontent to retrieve
 *
 * @returns The content of the node
 */
declare function getTextContent(blueprint: IDomFacade, node: FontoNode): string;
/**
 * @remarks
 * Get the highest level nodes of the given set.
 *
 * Given the following dom:
 *
 * ```
 *      O
 *     / \
 *    |   |
 *    A   O
 *    |   | \
 *    B   C  D
 * ```
 *
 * And the following input: A, B, C, D
 *
 * The nodes A, C, D are returned
 *
 * Refer to {@link blueprintQuery} for more information on how to import and use
 * this function.
 *
 * Consider using XPath instead (this is the outermost() function) as it is more
 * performant.
 *
 * @fontosdk
 *
 * @param blueprint -
 * @param nodeIdMap - A map from nodeId to its corresponding node
 *
 * @returns The highest level nodes, of which there were no ancestors found in the inputted map
 */
declare function getHighestLevelNodes(blueprint: IDomFacade, nodeIdMap: {
    /**
     * @fontosdk
     */
    [nodeId: string]: FontoNode;
}): FontoNode[];
/**
 * @remarks
 * blueprintQuery provides convenience methods to traverse the XML DOM represented
 * by a Blueprint.
 *
 * While these functions can still be used, XPaths are more powerful and usually
 * more readable.
 *
 * @fontosdk importable
 */
declare const blueprintQuery: {
    /**
     * @fontosdk
     */
    getDocumentNode: typeof getDocumentNode;
    /**
     * @fontosdk
     */
    isInDocument: typeof isInDocument;
    /**
     * @fontosdk
     */
    contains: typeof contains;
    /**
     * @fontosdk
     */
    getParentChildIndex: typeof getParentChildIndex;
    /**
     * @fontosdk
     */
    getChildAt: typeof getChildAt;
    /**
     * @fontosdk
     */
    getNodeLength: typeof getNodeLength;
    /**
     * @fontosdk
     */
    findAllAncestors: typeof findAllAncestors;
    /**
     * @fontosdk
     */
    findClosestAncestor: typeof findClosestAncestor;
    /**
     * @fontosdk
     */
    findCommonAncestor: typeof findCommonAncestor;
    /**
     * @fontosdk
     */
    findDescendants: typeof findDescendants;
    /**
     * @fontosdk
     */
    findNextSibling: typeof findNextSibling;
    /**
     * @fontosdk
     */
    findPreviousSibling: typeof findPreviousSibling;
    /**
     * @fontosdk
     */
    findChild: typeof findChild;
    /**
     * @fontosdk
     */
    findChildren: typeof findChildren;
    /**
     * @fontosdk
     */
    comparePositions: typeof comparePositions;
    /**
     * @fontosdk
     */
    compareOffsetPositions: typeof compareOffsetPositions;
    /**
     * @fontosdk
     */
    compareNodePositions: typeof compareNodePositions;
    /**
     * @fontosdk
     */
    getTextContent: typeof getTextContent;
    /**
     * @fontosdk
     */
    getHighestLevelNodes: typeof getHighestLevelNodes;
};
export default blueprintQuery;
