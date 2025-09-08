import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { FontoAttrNode, FontoCharacterDataNode, FontoDocumentNode, FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
import type { XPathQuery, XPathTest, XQConvertibleValue, XQExpression } from 'fontoxml-selectors/src/types';
import type Blueprint from './Blueprint';
import type BlueprintSelection from './BlueprintSelection';
import type MutationHookResult from './MutationHookResult';
/**
 * @remarks
 * The mutation hook callback may modify the XML through the provided blueprint and
 * can change the selection by modifying selection according to the needs of the
 * application. It should always return an instance of the {@link
 * MutationHookResult} class, indicating the result of the operation. In addition
 * to this result, the changes made to the blueprint should be valid for the
 * mutation to succeed. This validation is automatically performed if the callback
 * returns MutationHookResult.ok().
 *
 * Many standard mutation primitives are accessible from the fontoxml-base-flow
 * package, which is part of the base platform.
 *
 * For creation of new elements and other nodes, use the Document node of the
 * targeted document as a factory. See the documentation on {@link
 * https://developer.mozilla.org/en-US/docs/Web/API/Document/createElementNS |
 * createElementNS} for more information.
 *
 * Although the Nodes obtained through the blueprint and selection contain mutation
 * methods, never use these to mutate the XML document directly. Always use the
 * blueprint API.
 *
 * @see {@link MutationHookResult}
 * @see {@link Blueprint}
 * @see {@link addMutationHook}
 *
 * @fontosdk importable
 *
 * @param event     - The event that triggered this mutation hook.
 * @param blueprint - Blueprints provide a layer over the XML DOM in which changes can be made without
 *                    affecting the actual document(s).
 * @param format    - Provides access to the schema, including validation.
 * @param selection - The current selection, which can be modified to update the selection resulting
 *                    from the operation.
 *
 * @returns The result of this mutation. Return notAllowed() to cancel / disable the operation. If ok()
 * is returned, the operation will still be cancelled / disabled if the changes made to the blueprint
 * are not valid.
 */
export declare type MutationHookCallback = (event: MutationHookEvent, blueprint: Blueprint, format: Format, selection: BlueprintSelection) => MutationHookResult;
/**
 * @remarks
 * Object describing the XQuery function which will handle events.
 *
 * The guide {@link fonto-documentation/docs/customize/mutation-hooks.xml | Create
 * a mutation hook} shows how you can register the function. See {@link
 * fonto-documentation/docs/configure/learn-more-about/mutation-hooks.xml |
 * Mutation Hooks} for more details and examples.
 *
 * @fontosdk importable
 */
export declare type MutationHookXQueryFunctionReference = {
    /**
     * @remarks
     * The local name of the registered XQuery function.
     *
     * @fontosdk
     */
    functionLocalName: string;
    /**
     * @remarks
     * The namespace URI of the registered XQuery function.
     *
     * @fontosdk
     */
    namespaceURI: string;
};
/**
 * @remarks
 * Object describing a mutation hook to be registered.
 *
 * @fontosdk importable
 */
export declare type MutationHookConfig = {
    /**
     * @remarks
     * The selector specifying the nodes to which to react. Note that this must be in a
     * form of `self::para`, see {@link
     * fonto-documentation/docs/configure/learn-more-about/mutation-hooks.xml |
     * Mutation Hooks} for more information.
     *
     * @fontosdk
     */
    selector: XPathTest | XQExpression;
    /**
     * @remarks
     * When provided, the hook will only trigger when the result of this query changes
     * for any node matching the `selector` that remains part of a loaded document.
     *
     * @fontosdk
     */
    valueQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * The type of data returned by `valueQuery`, use the static properties of {@link
     * evaluateXPath}. It is required to set this when using the `valueQuery`.
     *
     * @fontosdk
     */
    expectedResultType?: number;
    /**
     * @remarks
     * Defines the function to respond the events. We recommend usage of the {@link
     * MutationHookXQueryFunctionReference} for a better API experience.
     *
     * @fontosdk
     */
    onEvent: MutationHookCallback | MutationHookXQueryFunctionReference;
};
/**
 * @remarks
 * Event triggered by a mutation hook.
 *
 * @fontosdk importable
 */
export declare type MutationHookEvent = {
    /**
     * @remarks
     * The type of change, this will always be one of the following: "add", "remove",
     * or "change".
     *
     * @fontosdk
     */
    type: string;
    /**
     * @remarks
     * The node affected node which matches the `selector`
     *
     * @fontosdk
     */
    node: FontoNode;
    /**
     * @remarks
     * The previous value, this will only be set when using the `valueQuery`.
     *
     * @fontosdk
     */
    oldValue: XQConvertibleValue;
    /**
     * @remarks
     * The new value, this will only be set when using the `valueQuery`.
     *
     * @fontosdk
     */
    newValue: XQConvertibleValue;
};
/**
 * @remarks
 * The base interface of a dom facade.
 *
 * @see {@link Blueprint}
 * @see {@link readOnlyBlueprint}
 *
 * @fontosdk importable
 */
export declare type IDomFacade = {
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
     * Returns the parent node of the given node.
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
     * Returns the owner document of the given node.
     *
     * If the node is itself a Document, the owner document is null. Use {@link
     * blueprintQuery.getDocumentNode} if you want the node itself in that case.
     *
     * @fontosdk
     */
    getOwnerDocument(node: FontoNode): FontoDocumentNode | null;
};
