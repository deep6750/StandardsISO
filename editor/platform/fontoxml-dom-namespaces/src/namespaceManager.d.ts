import type { FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link namespaceManager} instance directly.
 *
 * The namespace manager controls which namespace uri should be used for which
 * prefix. The mapping is used by various components to create elements and
 * attributes or to read from the DOM
 *
 * Currently, Fonto uses a global one-to-one mapping between uris and prefixes. One
 * prefix may only point to one uri, and one uri may only be referred to one
 * prefix.
 *
 * @fontosdk
 */
export declare class NamespaceManager {
    private constructor();
    /**
     * @remarks
     * Register a namespace / prefix combination
     *
     * @fontosdk
     *
     * @param prefix       -
     * @param namespaceUri -
     */
    addNamespace(prefix: string | null, namespaceUri: string | null): void;
    /**
     * @remarks
     * Get the registered namespace associated with the given prefix, given the
     * contextNode for extra information on namespaces used elsewhere in the document
     *
     * @fontosdk
     *
     * @param contextNode -
     * @param prefix      -
     */
    getNamespaceUri(contextNode: FontoNode | null, prefix: string | null): string | null | undefined;
    /**
     * @remarks
     * Get the registered prefix associated with the given uri, given the contextNode
     * for extra information on namespaces used elsewhere in the document
     *
     * @fontosdk
     *
     * @param contextNode  -
     * @param namespaceUri -
     */
    getPrefix(contextNode: FontoNode | null, namespaceUri: string | null): string | null | undefined;
    /**
     * @remarks
     * Get the registered prefix associated with the given uri, given the contextNode
     * for extra information on namespaces used elsewhere in the document. If prefix
     * doens't exists yet for a given namespaceURI, then generate a new one: ns0, ns1,
     * ns2, or ...
     *
     * @fontosdk
     *
     * @param contextNode  -
     * @param namespaceUri -
     */
    getOrCreatePrefix(contextNode: FontoNode | null, namespaceUri: string | null): string | null;
    /**
     * @remarks
     * Get the element qualified name corresponding to the given namespace and local
     * name, given the contextNode for extra information on namespaces used elsewhere
     * in the document.
     *
     * Use `getQualifiedNameForAttribute` to get the qualified name for an attribute.
     *
     * @fontosdk
     *
     * @param contextNode  -
     * @param namespaceUri -
     * @param localName    -
     */
    getQualifiedNameForElement(contextNode: FontoNode | null, namespaceUri: string | null, localName: string): string;
    /**
     * @remarks
     * Get the attribute qualified name corresponding to the given namespace and local
     * name, given the contextNode for extra information on namespaces used elsewhere
     * in the document.
     *
     * This method can resolve a qualified name for attributes; The null namespace uri
     * will always be bound to no prefix.
     *
     * @fontosdk
     *
     * @param contextNode  -
     * @param namespaceUri -
     * @param localName    -
     */
    getQualifiedNameForAttribute(contextNode: FontoNode | null, namespaceUri: string | null, localName: string): string;
    /**
     * @remarks
     * Get the QName, including parts making up such a QName associated with the given
     * qualified name, given the contextNode for extra information on namespaces used
     * elsewhere in the document.
     *
     * This method is intended for elements. For attribute qualified names, use
     * `resolveQualifiedNameForAttribute`.
     *
     * @fontosdk
     *
     * @param contextNode   -
     * @param qualifiedName -
     *
     * @returns object consisting of qualifiedName, namespaceURI, localName and prefix
     */
    resolveQualifiedNameForElement(contextNode: FontoNode | null, qualifiedName: string): {
        /**
         * @fontosdk
         */
        qualifiedName: string;
        /**
         * @fontosdk
         */
        namespaceURI: string | null;
        /**
         * @fontosdk
         */
        localName: string;
        /**
         * @fontosdk
         */
        prefix: string | null;
    };
    /**
     * @remarks
     * Get the QName, including parts making up such a QName associated with the given
     * qualified name, given the contextNode for extra information on namespaces used
     * elsewhere in the document.
     *
     * This method is intended for attributes. For element qualified names, use
     * `resolveQualifiedNameForElement`. For attributes the null namespace uri will
     * always be bound to no prefix.
     *
     * @fontosdk
     *
     * @param contextNode   -
     * @param qualifiedName -
     *
     * @returns object consisting of qualifiedName, namespaceURI, localName and prefix
     */
    resolveQualifiedNameForAttribute(contextNode: FontoNode | null, qualifiedName: string): {
        /**
         * @fontosdk
         */
        qualifiedName: string;
        /**
         * @fontosdk
         */
        namespaceURI: string | null;
        /**
         * @fontosdk
         */
        localName: string;
        /**
         * @fontosdk
         */
        prefix: string | null;
    };
    /**
     * @remarks
     * Convenience function to create an element in the correct namespace by specifying
     * only its qualified name (including the prefix, where appropriate).
     *
     * @fontosdk
     *
     * @param contextNode   -
     * @param qualifiedName -
     */
    createElement(contextNode: FontoNode, qualifiedName: string): FontoElementNode;
    /**
     * @remarks
     * Convenience function to create an element in the specified namespace by
     * specifying only its local name (without the prefix, that will be added
     * automatically).
     *
     * @fontosdk
     *
     * @param contextNode  -
     * @param namespaceUri -
     * @param localName    -
     */
    createElementNS(contextNode: FontoNode, namespaceUri: string | null, localName: string): FontoElementNode;
}
/**
 * @remarks
 * The namespace manager controls which namespace uri should be used for which
 * prefix. The mapping is used by various components to create elements and
 * attributes or to read from the DOM
 *
 * Currently, Fonto uses a global one-to-one mapping between uris and prefixes. One
 * prefix may only point to one uri, and one uri may only be referred to one
 * prefix.
 *
 * Please see {@link NamespaceManager | the class definition} for more information
 * on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const namespaceManager: NamespaceManager;
export default namespaceManager;
