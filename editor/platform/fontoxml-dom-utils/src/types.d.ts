/**
 * @fontosdk importable
 */
export declare type NodeSpec<TNode = FontoNode> = string[] | string | ((node: TNode) => boolean);
/**
 * @remarks
 * [JsonML]{@link http://www.jsonml.org/} is a light-weight dom serialization.
 *
 * #Example:
 *
 * ```
 * [
 *   "someElement",
 *   { "someAttribute": "someAttributeValue" },
 *   [
 *     "someFirstChild",
 *     [ "?someTarget", "some PI Data" ]
 *   ],
 *   "someText",
 *   [ "!", "A piece of comment"]
 * ]
 * ```
 *
 * @see {@link Stencil}s are an extension on JsonMl.
 * @see {@link parseJsonMlNode}
 * @see {@link serializeNodeToJsonMl}
 *
 * @fontosdk importable
 */
export declare type JsonMl = string | [
    '!',
    string
] | [
    '!DOCTYPE',
    string,
    string,
    string
] | [
    `?${string}`,
    string
] | [
    string,
    ...JsonMl[]
] | [
    string,
    {
        /**
         * @fontosdk
         */
        [attributeName: string]: string;
    },
    ...JsonMl[]
];
/**
 * @remarks
 * The mutability level determines which properties of a node are safe to access.
 *
 * - `immutable` - only allows access to properties that never change. Use an
 *   {@link IDomFacade} to read the DOM state and/or a {@link Blueprint} to
 *   update it.
 * - `readable` - allows reading the current DOM state but not modifying it. Most
 *   commonly occurs as
 *   {@link fontoxml-templated-views/src/types#NodeProxy | NodeProxy }, which
 *   implements this interface.
 * - `writable` - allows mutating DOM state directly. Almost never required, but
 *   typically used for any newly created nodes, as mutating those does not affect
 *   the actual documents in the editor.
 *
 * @fontosdk importable
 */
export declare type FontoNodeMutability = 'immutable' | 'readable' | 'writable';
/**
 * @fontosdk
 */
export declare type WithMutability<Mutability extends FontoNodeMutability, TImmutableProperties, TReadableProperties, TWritableProperties> = TImmutableProperties & (Mutability extends 'immutable' ? unknown : TReadableProperties) & (Mutability extends 'writable' ? TWritableProperties : unknown);
/**
 * @remarks
 * A node in the DOM. This is a node from our internal DOM implementation, do not
 * mix it with nodes from the Browser DOM implementation.
 *
 * @see {@link https://developer.mozilla.org/en/docs/Web/API/Node}
 * @see {@link NodeId}
 *
 * @fontosdk importable
 */
export declare type FontoNode<Mutability extends FontoNodeMutability = 'immutable'> = WithMutability<Mutability, {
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
    readonly nodeType: number;
    /**
     * @fontosdk
     */
    readonly nodeName: string;
}, {
    /**
     * @fontosdk
     */
    readonly ownerDocument: FontoDocumentNode<Mutability> | null;
    /**
     * @fontosdk
     */
    readonly parentNode: FontoNode<Mutability> | null;
    /**
     * @fontosdk
     */
    readonly childNodes: FontoNode<Mutability>[];
    /**
     * @fontosdk
     */
    readonly firstChild: FontoNode<Mutability> | null;
    /**
     * @fontosdk
     */
    readonly lastChild: FontoNode<Mutability> | null;
    /**
     * @fontosdk
     */
    readonly previousSibling: FontoNode<Mutability> | null;
    /**
     * @fontosdk
     */
    readonly nextSibling: FontoNode<Mutability> | null;
    /**
     * @fontosdk
     */
    get nodeValue(): string | null;
    /**
     * @fontosdk
     */
    get textContent(): string | null;
    /**
     * @fontosdk
     */
    cloneNode(deep?: boolean): FontoNode<'writable'>;
    /**
     * @fontosdk
     */
    contains(other: FontoNode<Mutability>): boolean;
}, {
    /**
     * @fontosdk
     */
    set nodeValue(value: string | null);
    /**
     * @fontosdk
     */
    set textContent(value: string | null);
    /**
     * @fontosdk
     */
    insertBefore<TNode extends FontoNode<Mutability>>(node: TNode, child: FontoNode<Mutability> | null): TNode;
    /**
     * @fontosdk
     */
    appendChild<TNode extends FontoNode<Mutability>>(node: TNode): TNode;
    /**
     * @fontosdk
     */
    replaceChild<TChild extends FontoNode<Mutability>>(node: FontoNode<Mutability>, child: TChild): TChild;
    /**
     * @fontosdk
     */
    removeChild<TChild extends FontoNode<Mutability>>(child: TChild): TChild;
    /**
     * @fontosdk
     */
    normalize(): void;
}>;
/**
 * @remarks
 * An element node in the DOM. This is a node from our internal DOM implementation,
 * do not mix it with nodes from the Browser DOM implementation.
 *
 * @see {@link https://developer.mozilla.org/en/docs/Web/API/Element}
 *
 * @fontosdk importable
 */
export declare type FontoElementNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoNode<Mutability> & WithMutability<Mutability, {
    /**
     * @fontosdk
     */
    readonly nodeType: 1;
    /**
     * @fontosdk
     */
    readonly namespaceURI: string | null;
    /**
     * @fontosdk
     */
    readonly prefix: string | null;
    /**
     * @fontosdk
     */
    readonly localName: string;
}, {
    /**
     * @fontosdk
     */
    readonly attributes: FontoAttrNode<Mutability>[];
    /**
     * @fontosdk
     */
    getAttribute(qualifiedName: string): string | null;
    /**
     * @fontosdk
     */
    getAttributeNS(namespace: string | null, localName: string): string | null;
    /**
     * @fontosdk
     */
    hasAttribute(qualifiedName: string): boolean;
    /**
     * @fontosdk
     */
    hasAttributeNS(namespace: string | null, localName: string): boolean;
    /**
     * @fontosdk
     */
    getAttributeNode(qualifiedName: string): FontoAttrNode<Mutability> | null;
    /**
     * @fontosdk
     */
    getAttributeNodeNS(namespace: string | null, localName: string): FontoAttrNode<Mutability> | null;
}, {
    /**
     * @fontosdk
     */
    setAttribute(qualifiedName: string, value: string): void;
    /**
     * @fontosdk
     */
    setAttributeNS(namespace: string | null, localName: string, value: string): void;
    /**
     * @fontosdk
     */
    removeAttribute(qualifiedName: string): void;
    /**
     * @fontosdk
     */
    removeAttributeNS(namespace: string | null, localName: string): void;
    /**
     * @fontosdk
     */
    toggleAttribute(qualifiedName: string, force?: boolean): boolean;
    /**
     * @fontosdk
     */
    setAttributeNode(attr: FontoAttrNode<Mutability>): FontoAttrNode<Mutability> | null;
    /**
     * @fontosdk
     */
    setAttributeNodeNS(attr: FontoAttrNode<Mutability>): FontoAttrNode<Mutability> | null;
    /**
     * @fontosdk
     */
    removeAttributeNode(attr: FontoAttrNode<Mutability>): FontoAttrNode<Mutability>;
}>;
/**
 * @remarks
 * An attribute node in the DOM. This is a node from our internal DOM
 * implementation, do not mix it with nodes from the Browser DOM implementation.
 *
 * @see {@link https://developer.mozilla.org/en/docs/Web/API/Attr}
 *
 * @fontosdk importable
 */
export declare type FontoAttrNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoNode<Mutability> & WithMutability<Mutability, {
    /**
     * @fontosdk
     */
    readonly nodeType: 2;
    /**
     * @fontosdk
     */
    readonly namespaceURI: string | null;
    /**
     * @fontosdk
     */
    readonly prefix: string | null;
    /**
     * @fontosdk
     */
    readonly localName: string;
    /**
     * @fontosdk
     */
    readonly name: string;
}, {
    /**
     * @fontosdk
     */
    readonly ownerElement: FontoElementNode<Mutability> | null;
    /**
     * @fontosdk
     */
    get value(): string;
}, {
    /**
     * @fontosdk
     */
    set value(value: string);
}>;
/**
 * @remarks
 * A document type node in the DOM. This is a node from our internal DOM
 * implementation, do not mix it with nodes from the Browser DOM implementation.
 *
 * @fontosdk importable
 */
export declare type FontoDocumentTypeNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoNode<Mutability> & WithMutability<Mutability, {
    /**
     * @fontosdk
     */
    readonly nodeType: 10;
    /**
     * @fontosdk
     */
    readonly name: string;
    /**
     * @fontosdk
     */
    readonly publicId: string;
    /**
     * @fontosdk
     */
    readonly systemId: string;
}, unknown, unknown>;
/**
 * @remarks
 * A document fragment node in the DOM. This is a node from our internal DOM
 * implementation, do not mix it with nodes from the Browser DOM implementation.
 *
 * @fontosdk importable
 */
export declare type FontoDocumentFragmentNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoNode<Mutability> & {
    /**
     * @fontosdk
     */
    readonly nodeType: 11;
};
/**
 * @remarks
 * A range in the DOM. This is a range from our internal DOM implementation so it
 * will only contain references to our own FontoNodes.
 *
 * Remember to use the Range#detach method when you're done with a range to prevent
 * memory leaks.
 *
 * @see {@link https://developer.mozilla.org/en/docs/Web/API/Range}
 * @see {@link BlueprintRange}
 * @see {@link BlueprintSelection}
 *
 * @fontosdk importable
 */
export declare type FontoRange<Mutability extends FontoNodeMutability = 'immutable'> = WithMutability<Mutability, {
    /**
     * @fontosdk
     */
    readonly startContainer: FontoNode<Mutability>;
    /**
     * @fontosdk
     */
    readonly startOffset: number;
    /**
     * @fontosdk
     */
    readonly endContainer: FontoNode<Mutability>;
    /**
     * @fontosdk
     */
    readonly endOffset: number;
    /**
     * @fontosdk
     */
    readonly collapsed: boolean;
    /**
     * @fontosdk
     */
    readonly commonAncestorContainer: FontoNode<Mutability>;
    /**
     * @fontosdk
     */
    cloneRange(): FontoRange<Mutability>;
    /**
     * @fontosdk
     */
    collapse(toStart?: boolean): any;
    /**
     * @fontosdk
     */
    detach(): void;
}, {
    /**
     * @fontosdk
     */
    setStart(node: FontoNode<Mutability>, offset: number): void;
    /**
     * @fontosdk
     */
    setEnd(node: FontoNode<Mutability>, offset: number): void;
    /**
     * @fontosdk
     */
    setStartBefore(node: FontoNode<Mutability>): void;
    /**
     * @fontosdk
     */
    setStartAfter(node: FontoNode<Mutability>): void;
    /**
     * @fontosdk
     */
    setEndBefore(node: FontoNode<Mutability>): void;
    /**
     * @fontosdk
     */
    setEndAfter(node: FontoNode<Mutability>): void;
    /**
     * @fontosdk
     */
    selectNode(node: FontoNode<Mutability>): void;
    /**
     * @fontosdk
     */
    selectNodeContents(node: FontoNode<Mutability>): void;
    /**
     * @fontosdk
     */
    compareBoundaryPoints(how: number, sourceRange: FontoRange<Mutability>): number;
}, unknown>;
/**
 * @remarks
 * A text node in the DOM. This is a node from our internal DOM implementation, do
 * not mix it with nodes from the Browser DOM implementation.
 *
 * @fontosdk importable
 */
export declare type FontoTextNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoCharacterDataNode<Mutability> & WithMutability<Mutability, {
    /**
     * @fontosdk
     */
    readonly nodeType: 3 | 4;
}, unknown, {
    /**
     * @fontosdk
     */
    splitText(offset: number): FontoTextNode<'writable'>;
}>;
/**
 * @remarks
 * A processing instruction node in the DOM. This is a node from our internal DOM
 * implementation, do not mix it with nodes from the Browser DOM implementation.
 *
 * @fontosdk importable
 */
export declare type FontoProcessingInstructionNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoCharacterDataNode<Mutability> & WithMutability<Mutability, {
    /**
     * @fontosdk
     */
    readonly nodeType: 7;
    /**
     * @fontosdk
     */
    readonly target: string;
}, unknown, unknown>;
/**
 * @fontosdk importable
 */
export declare type FontoDOMImplementation = {
    /**
     * @fontosdk
     */
    createDocumentType(qualifiedName: string, publicId: string, systemId: string): FontoDocumentTypeNode<'writable'>;
};
/**
 * @remarks
 * A document node in the DOM. This is a node from our internal DOM implementation,
 * do not mix it with nodes from the Browser DOM implementation.
 *
 * @see {@link https://developer.mozilla.org/en/docs/Web/API/Document}
 *
 * @fontosdk importable
 */
export declare type FontoDocumentNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoNode<Mutability> & WithMutability<Mutability, {
    /**
     * @fontosdk
     */
    readonly nodeType: 9;
    /**
     * @fontosdk
     */
    readonly implementation: FontoDOMImplementation;
    /**
     * @fontosdk
     */
    createAttribute(localName: string): FontoAttrNode<'writable'>;
    /**
     * @fontosdk
     */
    createAttributeNS(namespace: string | null, qualifiedName: string): FontoAttrNode<'writable'>;
    /**
     * @fontosdk
     */
    createElement(localName: string): FontoElementNode<'writable'>;
    /**
     * @fontosdk
     */
    createElementNS(namespace: string | null, qualifiedName: string): FontoElementNode<'writable'>;
    /**
     * @fontosdk
     */
    createDocumentFragment(): FontoDocumentFragmentNode<'writable'>;
    /**
     * @fontosdk
     */
    createTextNode(data: string): FontoTextNode<'writable'>;
    /**
     * @fontosdk
     */
    createCDATASection(data: string): FontoCDATASectionNode<'writable'>;
    /**
     * @fontosdk
     */
    createComment(data: string): FontoCommentNode<'writable'>;
    /**
     * @fontosdk
     */
    createProcessingInstruction(target: string, data: string): FontoProcessingInstructionNode<'writable'>;
    /**
     * @fontosdk
     */
    adoptNode(node: FontoNode<'writable'>): FontoNode<'writable'>;
    /**
     * @fontosdk
     */
    createRange(): FontoRange<Mutability>;
}, {
    /**
     * @fontosdk
     */
    readonly doctype: FontoDocumentTypeNode<Mutability> | null;
    /**
     * @fontosdk
     */
    readonly documentElement: FontoElementNode<Mutability> | null;
}, unknown>;
/**
 * @remarks
 * A comment node in the DOM. This is a node from our internal DOM implementation,
 * do not mix it with nodes from the Browser DOM implementation.
 *
 * @fontosdk importable
 */
export declare type FontoCommentNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoCharacterDataNode<Mutability> & {
    /**
     * @fontosdk
     */
    readonly nodeType: 8;
};
/**
 * @remarks
 * A character data node in the DOM. This is either text, comment or processing
 * instruction.
 *
 * This is a node from our internal DOM implementation, do not mix it with nodes
 * from the Browser DOM implementation.
 *
 * @fontosdk importable
 */
export declare type FontoCharacterDataNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoNode<Mutability> & WithMutability<Mutability, {
    /**
     * @fontosdk
     */
    nodeType: 3 | 4 | 7 | 8;
}, {
    /**
     * @fontosdk
     */
    get data(): string;
    /**
     * @fontosdk
     */
    get length(): number;
    /**
     * @fontosdk
     */
    substringData(offset: number, count: number): string;
}, {
    /**
     * @fontosdk
     */
    set data(value: string);
    /**
     * @fontosdk
     */
    appendData(data: string): void;
    /**
     * @fontosdk
     */
    insertData(offset: number, data: string): void;
    /**
     * @fontosdk
     */
    deleteData(offset: number, count: number): void;
    /**
     * @fontosdk
     */
    replaceData(offset: number, count: number, data: string): void;
}>;
/**
 * @remarks
 * A CDATA section node in the DOM. This is a node from our internal DOM
 * implementation, do not mix it with nodes from the Browser DOM implementation.
 *
 * CDATASection nodes are not normally found in documents in Fonto Editor as they
 * are converted to Text nodes when a document is loaded.
 *
 * @fontosdk importable
 */
export declare type FontoCDATASectionNode<Mutability extends FontoNodeMutability = 'immutable'> = FontoTextNode<Mutability> & {
    /**
     * @fontosdk
     */
    readonly nodeType: 4;
};
