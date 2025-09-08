import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { FontoAttrNode, FontoCharacterDataNode, FontoDocumentNode, FontoDocumentTypeNode, FontoElementNode, FontoNode, FontoProcessingInstructionNode } from 'fontoxml-dom-utils/src/types';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Provides a layer around a given node using which access to the node can be
 * intercepted. This will enable Fonto to automatically update the correct parts
 * of a view when the data related to the node that is used in that view changes.
 *
 * This constructor should not be used by applications. Instances of NodeProxy
 * are obtained when rendering custom widgets, or are provided to the
 * {@link CvkCreateInnerJsonMl} callback for members of the object CVK families.
 *
 * See the various FontoNode types for usable properties. Note that the
 * following methods / properties are not implemented and throw an error if they
 * are used:
 *
 * - {@link FontoNode}'s `contains` method
 * - {@link FontoDocumentNode}'s `doctype`, `documentElement` and `implementation` properties
 * - {@link FontoDocumentNode}'s `adoptNode` and all methods used to create new nodes or ranges
 * - {@link FontoElementNode}'s `getAttributeNode` and `getAttributeNodeNS` methods
 *
 * @fontosdk
 */
declare class NodeProxy<TNode extends FontoNode = FontoNode> implements FontoNode<'readable'>, Omit<FontoAttrNode<'readable'>, 'nodeType'>, Omit<FontoCharacterDataNode<'readable'>, 'nodeType'>, Omit<FontoDocumentNode<'readable'>, 'nodeType'>, Omit<FontoDocumentTypeNode<'readable'>, 'nodeType'>, Omit<FontoElementNode<'readable'>, 'nodeType'>, Omit<FontoProcessingInstructionNode<'readable'>, 'nodeType'> {
    private constructor();
    /**
     * @fontosdk
     */
    nodeType: TNode['nodeType'];
    /**
     * @fontosdk
     */
    nodeName: string;
    /**
     * @fontosdk
     */
    namespaceURI: string | null;
    /**
     * @fontosdk
     */
    prefix: string | null;
    /**
     * @fontosdk
     */
    localName: string;
    /**
     * @fontosdk
     */
    target: string;
    /**
     * @fontosdk
     */
    name: string;
    /**
     * @fontosdk
     */
    publicId: string;
    /**
     * @fontosdk
     */
    systemId: string;
    /**
     * @fontosdk
     */
    readonly ELEMENT_NODE: number;
    /**
     * @fontosdk
     */
    readonly ATTRIBUTE_NODE: number;
    /**
     * @fontosdk
     */
    readonly TEXT_NODE: number;
    /**
     * @fontosdk
     */
    readonly CDATA_SECTION_NODE: number;
    /**
     * @fontosdk
     */
    readonly ENTITY_REFERENCE_NODE: number;
    /**
     * @fontosdk
     */
    readonly ENTITY_NODE: number;
    /**
     * @fontosdk
     */
    readonly PROCESSING_INSTRUCTION_NODE: number;
    /**
     * @fontosdk
     */
    readonly COMMENT_NODE: number;
    /**
     * @fontosdk
     */
    readonly DOCUMENT_NODE: number;
    /**
     * @fontosdk
     */
    readonly DOCUMENT_TYPE_NODE: number;
    /**
     * @fontosdk
     */
    readonly DOCUMENT_FRAGMENT_NODE: number;
    /**
     * @fontosdk
     */
    readonly NOTATION_NODE: number;
    /**
     * @fontosdk
     */
    get nodeValue(): string | null;
    /**
     * @fontosdk
     */
    get textContent(): string | null;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    contains(_other: FontoNode<'readable'>): never;
    /**
     * Creates a copy of the node and optionally its subtree.
     *
     * @fontosdk
     */
    cloneNode(deep?: boolean): FontoNode<'writable'>;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    get doctype(): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    get documentElement(): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    get implementation(): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createAttribute(_localName: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createAttributeNS(_namespace: string | null, _qualifiedName: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createElement(_localName: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createElementNS(_namespace: string | null, _qualifiedName: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createDocumentFragment(): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createTextNode(_data: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createCDATASection(_data: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createComment(_data: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createProcessingInstruction(_target: string, _data: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    adoptNode(_node: FontoNode<'writable'>): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    createRange(): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    getAttributeNode(_qualifiedName: string): never;
    /**
     * Not implemented
     *
     * @fontosdk
     */
    getAttributeNodeNS(_namespaceUri: string | null, _localName: string): never;
    /**
     * @remarks
     * Returns a NodeProxy representing the node's owner document.
     *
     * @fontosdk
     */
    get ownerDocument(): NodeProxy<FontoDocumentNode> | null;
    /**
     * @remarks
     * Returns a NodeProxy representing the node's owner element.
     *
     * @fontosdk
     */
    get ownerElement(): NodeProxy<FontoElementNode> | null;
    /**
     * @remarks
     * Returns the node's data, assuming it is a CharacterData instance.
     *
     * @fontosdk
     */
    get data(): string;
    /**
     * @remarks
     * Returns the length of the node, assuming it is a CharacterData instance.
     *
     * @fontosdk
     */
    get length(): number;
    /**
     * @remarks
     * Returns NodeProxies representing all the attributes of the node, assuming it is
     * an Element.
     *
     * @fontosdk
     */
    get attributes(): NodeProxy<FontoAttrNode>[];
    /**
     * @remarks
     * Returns the number of child nodes of the node.
     *
     * @fontosdk
     */
    get childCount(): number;
    /**
     * @remarks
     * Returns the number of child elements of the node, assuming it is an Element.
     *
     * @fontosdk
     */
    get childElementCount(): number;
    /**
     * @remarks
     * Returns a NodeProxy representing the parent node of this node.
     *
     * @fontosdk
     */
    get parentNode(): NodeProxy | null;
    /**
     * @remarks
     * Returns NodeProxies representing all child nodes under the current node
     *
     * This introduces dependencies on the childNodes property of this node
     *
     * @fontosdk
     */
    get childNodes(): NodeProxy[];
    /**
     * @remarks
     * Returns a nodeProxy representing the next sibling of the current node
     *
     * This introduces dependencies on the childNodes property of this node's
     * parentNode
     *
     * @fontosdk
     */
    get nextSibling(): NodeProxy | null;
    /**
     * @remarks
     * Returns a nodeProxy representing the previous sibling of the current node
     *
     * This introduces dependencies on the childNodes property of this node's
     * parentNode
     *
     * @fontosdk
     */
    get previousSibling(): NodeProxy | null;
    /**
     * @remarks
     * Returns a nodeProxy representing the first child of the current node
     *
     * This introduces dependencies on the childNodes property of this node
     *
     * @fontosdk
     */
    get firstChild(): NodeProxy | null;
    /**
     * @remarks
     * Returns a nodeProxy representing the first child of the current node
     *
     * This introduces dependencies on the childNodes property of this node
     *
     * @fontosdk
     */
    get lastChild(): NodeProxy | null;
    /**
     * @remarks
     * Returns the nodes value as data, assuming it is an attribute.
     *
     * @fontosdk
     */
    get value(): string;
    /**
     * @remarks
     * Returns a string containing the part of CharacterData.data of the specified
     * length and starting at the specified offset.
     *
     * @fontosdk
     *
     * @param offset - An integer between 0 and the length of the string.
     * @param count  - An integer between 0 and the length of the string.
     *
     * @returns The substring extracted from the textual data of the CharacterData node.
     */
    substringData(offset: number, count?: number): string;
    /**
     * @remarks
     * Returns the value of the attribute with the given name for the current element,
     * or null if the attribute doesn't exist.
     *
     * @fontosdk
     *
     * @param attributeName - The name of the attribute to search for.
     *
     * @returns The value of the attribute.
     */
    getAttribute(attributeName: string): string | null;
    /**
     * @remarks
     * Returns the value of the attribute with the given local name and namespace for
     * the current element, or null if the attribute doesn't exist.
     *
     * @fontosdk
     *
     * @param namespaceUri - The namespace uri of the attribute
     * @param localName    - The local name of the attribute
     *
     * @returns The value of the attribute.
     */
    getAttributeNS(namespaceUri: string | null, localName: string): string | null;
    /**
     * @remarks
     * Returns whether the node has an attribute with the given name
     *
     * @fontosdk
     *
     * @param qualifiedName - The qualified name of the attribute
     *
     * @returns Whether the attribute is present
     */
    hasAttribute(qualifiedName: string): boolean;
    /**
     * @remarks
     * Returns whether the node has an attribute with the given local name and
     * namespace
     *
     * @fontosdk
     *
     * @param namespaceUri - The URI of the attribute
     * @param localName    - The local name of the attribute
     *
     * @returns Whether the attribute is present
     */
    hasAttributeNS(namespaceUri: string | null, localName: string): boolean;
    /**
     * @remarks
     * Perform a complex query for other nodes in the document, starting at the current
     * sourceNode. Using this method avoids taking dependencies on any intermediate
     * result other than the result of the query, which prevents unnecessary redraws.
     *
     * DO NOT use any node from findRelatedNodes its closure in the query, as that
     * would result in extra dependencies.
     *
     * Example: (find all nodes with the same data as the current node)
     *
     * ```
     * const interestingData = innerNode.firstChild.data;
     * sourceNode.findRelatedNodes(function query (innerNode) {
     *     const interestingAncestor = evaluateXPathToFirstNode(
     *         'ancestor::interesting[1]',
     *         innerNode,
     *         readOnlyBlueprint);
     *
     *     return blueprintQuery.findDescendants(
     *         readOnlyBlueprint,
     *         interestingAncestor,
     *         (node => node.firstChild.data === interestingData);
     * });
     * ```
     *
     * Because this selector could change often, NodeProxy#findRelatedNodes is a better
     * fit for this problem than NodeProxy#findDescendants
     *
     * @fontosdk
     *
     * @param findRelatedNodes - Callback to call to find those related nodes
     *
     * @returns The result of the query
     */
    findRelatedNodes(findRelatedNodes: (nodeProxy: NodeProxy) => FontoNode[]): NodeProxy[];
    /**
     * @remarks
     * Find all descendants of this node matching the descendantSelector.
     *
     * Using this query avoids recomputing possibly heavy queries every time something
     * under this node changes, replacing it by an indexed lookup.
     *
     * @fontosdk
     *
     * @param descendantSelector - selector determining which descendants to return
     *
     * @returns All descendants matching the selector
     *
     * @deprecated This method predates XPath dependency tracking and does not
     * update when attributes change. Usage should be replaced with a normal
     * XPath query.
     */
    findDescendants(descendantSelector: XPathTest | XQExpression): NodeProxy[];
    /**
     * @remarks
     * Similar to {@link DocumentsManager#documentMeetsRequiredAspects}, but ensures
     * the fragment updates when these aspects change.
     *
     * @fontosdk
     *
     * @param requiredAspects - The required aspects
     *
     * @returns Whether the document meets those aspects
     */
    documentMeetsRequiredAspects(requiredAspects: {
        /**
         * @fontosdk
         */
        [aspectName: string]: unknown;
    }): boolean;
}
export default NodeProxy;
