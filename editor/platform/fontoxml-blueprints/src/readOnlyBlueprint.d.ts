import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { FontoAttrNode, FontoCharacterDataNode, FontoDocumentNode, FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { NodeProxy } from 'fontoxml-templated-views/src/types';
import type { IDomFacade } from './types';
/**
 * @remarks
 * This is the class definition of the {@link readOnlyBlueprint} singleton. It is
 * not meant to be instantiated again.
 *
 * A read-only blueprint can be used in APIs which require a {@link Blueprint},
 * only read from the DOM and a blueprint is not otherwise present.
 *
 * Do not use this interface directly, only pass it to XPath and other APIs that
 * require a Blueprint.
 *
 * @see {@link Blueprint}
 *
 * @fontosdk
 */
declare class ReadOnlyBlueprint implements IDomFacade {
    private constructor();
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
     * Get the parent of this element.
     *
     * If the node is an attribute, the ownerElement is returned.
     *
     * @fontosdk
     *
     * @param node - the node for which to retrieve the parent node
     */
    getParentNode(node: FontoNode): FontoNode | null;
    /**
     * @remarks
     * Returns the first child of the given node.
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
     * Returns the last child of the given node.
     *
     * @fontosdk
     *
     * @param node   - the node for which to retrieve the last child
     *
     * @returns The last child of the given node, or null if there is none
     */
    getLastChild(node: FontoNode): FontoNode | null;
    /**
     * @remarks
     * Returns the next sibling of the given node.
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
     * Returns the previous sibling of the given node.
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
     * Returns the value of the given element's attribute with the given name.
     *
     * @fontosdk
     *
     * @param node          - the element for which to retrieve the attribute value
     * @param qualifiedName - the qualified name of the attribute to be retrieved
     *
     * @returns The value of the given attribute, or null if the attribute does not exist.
     */
    getAttribute(node: FontoElementNode, attributeName: string): string | null;
    /**
     * @remarks
     * Get all attributes of this element.
     *
     * @fontosdk
     *
     * @param node   - the element from which to get all of the attributes
     *
     * @returns The attributes of the given node
     */
    getAllAttributes(node: FontoElementNode): FontoAttrNode[];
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
     * Returns the data for the given node.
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
}
/**
 * @remarks
 * A read-only blueprint can be used in APIs which require a {@link Blueprint},
 * only read from the DOM and a blueprint is not otherwise present.
 *
 * Do not use this interface directly, only pass it to XPath and other APIs that
 * require a Blueprint.
 *
 * @see {@link Blueprint}
 *
 * @fontosdk importable
 */
declare const readOnlyBlueprint: ReadOnlyBlueprint;
export default readOnlyBlueprint;
