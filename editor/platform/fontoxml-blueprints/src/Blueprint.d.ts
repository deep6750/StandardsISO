import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { FontoAttrNode, FontoCharacterDataNode, FontoDocumentNode, FontoElementNode, FontoNode, FontoTextNode } from 'fontoxml-dom-utils/src/types';
import type { IDomFacade } from './types';
/**
 * @remarks
 * A blueprint provides a layer over the actual dom in which it is possible to
 * change the structure without affecting the actual document.
 *
 * Besides this, it is possible to make new overlays in which mutations can be
 * made, validated, and possibly be reverted. This is especially useful when
 * writing mutations which have to try multiple things.
 *
 * @see {@link readOnlyBlueprint}
 *
 * @fontosdk importable
 */
declare class Blueprint implements IDomFacade {
    private constructor();
    /**
     * @remarks
     * Look up the node with the given ID.
     *
     * @fontosdk
     *
     * @param nodeId - The node ID to look up
     *
     * @returns The Node with the given ID
     */
    lookup(nodeId: NodeId): FontoNode | undefined;
    /**
     * @remarks
     * Begins a blueprint overlay. All operations performed while an overlay is active
     * can be reversed if the overlay is discarded or made permanent if the overlay is
     * accepted.
     *
     * @fontosdk
     */
    beginOverlay(): void;
    /**
     * @remarks
     * Makes all mutations performed during the current overlay permanent.
     *
     * @fontosdk
     */
    applyOverlay(): void;
    /**
     * @remarks
     * Discards all mutations performed during the current overlay, reverting the
     * Blueprint to the state before the overlay was started.
     *
     * @fontosdk
     */
    discardOverlay(): void;
    /**
     * @remarks
     * Returns the owner document of the given node according to the blueprint.
     *
     * If the node is itself a Document, the owner document is null. Use {@link
     * blueprintQuery.getDocumentNode} if you want the node itself in that case.
     *
     * @fontosdk
     */
    getOwnerDocument(node: FontoNode): FontoDocumentNode | null;
    /**
     * @remarks
     * Returns the parent node of the given node according to the blueprint.
     *
     * If the node is an attribute, the ownerElement is returned.
     *
     * @fontosdk
     *
     * @param node - the node for which to retrieve the parent node
     *
     * @returns The parent node of the given node, or null if there is none
     */
    getParentNode(node: FontoNode): FontoNode | null;
    /**
     * @remarks
     * Returns the first child of the given node according to the blueprint.
     *
     * @fontosdk
     *
     * @param node - the node for which to retrieve the first child
     *
     * @returns The first child of the given node, or null if there is none
     */
    getFirstChild(node: FontoNode): FontoNode | null;
    /**
     * @remarks
     * Returns the last child of the given node according to the blueprint.
     *
     * @fontosdk
     *
     * @param node - the node for which to retrieve the last child
     *
     * @returns The last child of the given node, or null if there is none
     */
    getLastChild(node: FontoNode): FontoNode | null;
    /**
     * @remarks
     * Returns the next sibling of the given node according to the blueprint.
     *
     * @fontosdk
     *
     * @param node - the node for which to retrieve the next sibling
     *
     * @returns The next sibling of the given node, or null if there is none
     */
    getNextSibling(node: FontoNode): FontoNode | null;
    /**
     * @remarks
     * Returns the previous sibling of the given node according to the blueprint.
     *
     * @fontosdk
     *
     * @param node - the node for which to retrieve the previous sibling
     *
     * @returns The previous sibling of the given node, or null if there is none
     */
    getPreviousSibling(node: FontoNode): FontoNode | null;
    /**
     * @remarks
     * Returns the child nodes of the given node according to the blueprint.
     *
     * @fontosdk
     *
     * @param node - the node for which to retrieve the child nodes
     *
     * @returns The child nodes of the given node
     */
    getChildNodes(node: FontoNode): FontoNode[];
    /**
     * @remarks
     * Moves node from another document and returns it. This makes configuration from
     * the new document apply to node.
     *
     * In general it is not necessary to call adoptNode, as moving the node to a new
     * document will do this automatically, and most configuration-dependent APIs
     * (including validation) will not work reliably for nodes that are not in a
     * document tree.
     *
     * @fontosdk
     *
     * @param document -
     * @param node     -
     */
    adoptNode(document: FontoDocumentNode, node: FontoNode): FontoNode;
    /**
     * @remarks
     * Inserts the given node at the given position in the DOM represented by the
     * Blueprint.
     *
     * This function removes the given node you are moving and this makes all positions
     * inside the node collapse to its old location. If you need to preserve positions,
     * please check {@link unsafeMoveNodes}.
     *
     * @fontosdk
     *
     * @param parentNode    - Parent node under which to insert the new node
     * @param newNode       - The new node to insert
     * @param referenceNode - Node which should become the next sibling of the new node.
     *
     * @returns The new node
     */
    insertBefore(parentNode: FontoNode, newNode: FontoNode, referenceNode: FontoNode | null): FontoNode;
    /**
     * @remarks
     * Append a child to the parentNode, inserting it as the last child. Shorthand for
     * insertBefore(parentnode, node, null);
     *
     * @fontosdk
     *
     * @param parentNode - The node to append the child to
     * @param node       - The node to append
     *
     * @returns The inserted node
     */
    appendChild(parentNode: FontoNode, node: FontoNode): FontoNode;
    /**
     * @remarks
     * Removes the given node from its parent in the DOM represented by the Blueprint.
     *
     * @fontosdk
     *
     * @param parentNode - Parent node from which to remove the node
     * @param node       - The node to remove
     *
     * @returns The removed node
     */
    removeChild(parentNode: FontoNode, node: FontoNode): FontoNode;
    /**
     * @remarks
     * Replaces the given node with another node in the DOM represented by the
     * Blueprint.
     *
     * @fontosdk
     *
     * @param parentNode - Parent node under which to replace the node
     * @param newNode    - The new node to insert
     * @param oldNode    - The node to remove
     *
     * @returns The removed node
     */
    replaceChild(parentNode: FontoNode, newNode: FontoNode, oldNode: FontoNode): FontoNode;
    /**
     * @remarks
     * Create a full clone from the given node, from the context in this blueprint.
     *
     * @fontosdk
     *
     * @param node - The node to clone
     * @param deep - Whether the children of the node should be cloned too
     *
     * @returns The clone of the given node
     */
    cloneNode(node: FontoNode, deep: boolean): FontoNode;
    /**
     * @remarks
     * Returns the value of the given element's attribute with the given name.
     *
     * @fontosdk
     *
     * @param node          - the element for which to retrieve the attribute value
     * @param qualifiedName - the qualified name of the attribute to be retrieved
     *
     * @returns The value of the given attribute, or null if the attribute does not exist.
     */
    getAttribute(node: FontoElementNode, qualifiedName: string): string | null;
    /**
     * @remarks
     * Returns the value of the given element's attribute with the given
     * namespace and local name
     *
     * @fontosdk
     *
     * @param node         - the element for which to retrieve the attribute value
     * @param namespaceURI - The namespace uri of the attribute
     * @param localName    - the local name of the attribute
     *
     * @returns The value of the given attribute, or null if the attribute does not exist.
     */
    getAttributeNS(node: FontoElementNode, namespaceURI: string | null, localName: string): string | null;
    /**
     * @remarks
     * Returns node's attribute with the given namespace and local name
     *
     * @fontosdk
     *
     * @param node         - The node to get the attribute node from
     * @param namespaceURI - The namespace uri of the attribute
     * @param localName    - the local name of the attribute
     *
     * @returns The value of the given attribute, or null if the attribute does not exist.
     */
    getAttributeNodeNS(node: FontoElementNode, namespaceURI: string | null, localName: string): FontoAttrNode | null;
    /**
     * @remarks
     * Sets the value of the given node's attribute with the given namespace and
     * qualified name to the given value.
     *
     * @fontosdk
     *
     * @param node           -
     * @param namespaceURI   -
     * @param qualifiedName  -
     * @param attributeValue -
     */
    setAttributeNS(node: FontoElementNode, namespaceURI: string | null, qualifiedName: string, attributeValue: string): void;
    /**
     * @remarks
     * Sets the value of the given node's attribute with the given name to the given
     * value.
     *
     * @fontosdk
     *
     * @param node           - Node for which to set the attribute value
     * @param qualifiedName  - Name of the attribute to be set
     * @param attributeValue - New value for the attribute
     */
    setAttribute(node: FontoElementNode, qualifiedName: string, attributeValue: string): void;
    /**
     * @remarks
     * Removes the given node's attribute with the given name.
     *
     * @fontosdk
     *
     * @param node          - Node for which to set the attribute value
     * @param qualifiedName - Name of the attribute to be removed
     */
    removeAttribute(node: FontoElementNode, qualifiedName: string): void;
    /**
     * @remarks
     * Removes the given node's attribute with the given namespace and local name
     *
     * @fontosdk
     *
     * @param node         -
     * @param namespaceURI -
     * @param localName    -
     */
    removeAttributeNS(node: FontoElementNode, namespaceURI: string | null, localName: string): void;
    /**
     * @remarks
     * Removes the given node's attribute
     *
     * @fontosdk
     *
     * @param node      -
     * @param attribute -
     */
    removeAttributeNode(node: FontoElementNode, attribute: FontoAttrNode): void;
    /**
     * @remarks
     * Get all the attributes of this element, including attributes which are
     * only known in the Blueprint
     *
     * @fontosdk
     *
     * @param node - the element from which to get all of the attributes
     *
     * @returns The attributes of the given node
     */
    getAllAttributes(node: FontoElementNode): FontoAttrNode[];
    /**
     * @remarks
     * Returns the data for the given node according to the Blueprint.
     *
     * The data of a character data node is its text, the data of an attribute
     * is its value.
     *
     * @fontosdk
     *
     * @param node - the node for which to retrieve the data
     *
     * @returns The data for the given node
     */
    getData(node: FontoAttrNode | FontoCharacterDataNode): string;
    /**
     * @remarks
     * Sets the data for the given node according to the Blueprint.
     *
     * @fontosdk
     *
     * @param node - The node for which to set the data. This should be a CharacterData node, like a Text
     *               node, a Comment node or a ProcessingInstruction node.
     * @param data - The new data for the node
     */
    setData(node: FontoCharacterDataNode, data: string): void;
    /**
     * @remarks
     * Replace a part of the data of the node by starting from an offset.
     *
     * @fontosdk
     *
     * @param node               - The node to append
     * @param offset             - The starting point of replacement
     * @param count              - The length of removal
     * @param data               - The new data for replacement
     * @param keepPositionsAfter - If true, the position directly after the data being replaced will end up
     *                             after the replacement, otherwise it will be set to the start of the
     *                             replacement
     */
    replaceData(node: FontoCharacterDataNode, offset: number, count: number, data: string, keepPositionsAfter?: boolean): void;
    /**
     * @remarks
     * Splits the given text node in two.
     *
     * Positions in node beyond the split point will be moved into the second half. The
     * position at the split point remains at the end of node.
     *
     * @fontosdk
     *
     * @param node   - The text node to split
     * @param offset - Index of the first character in node's data after the split
     *
     * @returns The second half after the split (the given node becomes the first half).
     */
    splitText(node: FontoTextNode, offset: number): FontoTextNode;
}
export default Blueprint;
