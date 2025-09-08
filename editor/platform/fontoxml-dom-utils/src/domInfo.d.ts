import type { FontoAttrNode, FontoCharacterDataNode, FontoCommentNode, FontoDocumentFragmentNode, FontoDocumentNode, FontoDocumentTypeNode, FontoElementNode, FontoNode, FontoNodeMutability, FontoProcessingInstructionNode, FontoTextNode } from './types';
/**
 * @remarks
 * Checks whether the given node is an element, optionally with the given name
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 * @param name - Optional nodeName. If specified, the function will only return true if node.nodeName
 *               is equal to name.
 *
 * @returns Whether the node matches
 */
declare function isElement<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability> | null, name?: string): node is FontoElementNode<Mutability>;
/**
 * @remarks
 * Checks whether the given node is an attribute node.
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 *
 * @returns Whether the node matches
 */
declare function isAttribute<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability>): node is FontoAttrNode<Mutability>;
/**
 * @remarks
 * Checks whether the given node is a text or CDATA node
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 *
 * @returns Whether the node matches
 */
declare function isTextNode<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability> | null): node is FontoTextNode<Mutability>;
/**
 * @remarks
 * Checks whether the given node is a processing instruction node.
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 *
 * @returns Whether the node matches
 */
declare function isProcessingInstruction<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability>): node is FontoProcessingInstructionNode<Mutability>;
/**
 * @remarks
 * Checks whether the given node is a comment node
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 *
 * @returns Whether the node matches
 */
declare function isComment<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability>): node is FontoCommentNode<Mutability>;
/**
 * @remarks
 * Checks whether the given node is a document node
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 *
 * @returns Whether the node matches
 */
declare function isDocument<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability> | null): node is FontoDocumentNode<Mutability>;
/**
 * @remarks
 * Checks whether the given node is a document type node
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 *
 * @returns Whether the node matches
 */
declare function isDocumentType<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability>): node is FontoDocumentTypeNode<Mutability>;
/**
 * @remarks
 * Checks whether the given node is a document fragment node
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 *
 * @returns Whether the node matches
 */
declare function isDocumentFragment<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability>): node is FontoDocumentFragmentNode<Mutability>;
/**
 * @remarks
 * Checks whether the given node is a character data node (text, comment or
 * processing instruction)
 *
 * Refer to {@link domInfo} for more information on how to import and use this
 * function.
 *
 * @fontosdk
 *
 * @param node - The node to test. Null is accepted and will always return false.
 *
 * @returns Whether the node matches
 */
declare function isCharacterData<Mutability extends FontoNodeMutability>(node: FontoNode<Mutability>): node is FontoCharacterDataNode<Mutability>;
/**
 * @remarks
 * The domInfo utility contains helper functions to identify XML DOM node types.
 *
 * @fontosdk importable
 */
declare const domInfo: {
    /**
     * @fontosdk
     */
    isElement: typeof isElement;
    /**
     * @fontosdk
     */
    isAttribute: typeof isAttribute;
    /**
     * @fontosdk
     */
    isTextNode: typeof isTextNode;
    /**
     * @fontosdk
     */
    isProcessingInstruction: typeof isProcessingInstruction;
    /**
     * @fontosdk
     */
    isComment: typeof isComment;
    /**
     * @fontosdk
     */
    isDocument: typeof isDocument;
    /**
     * @fontosdk
     */
    isDocumentType: typeof isDocumentType;
    /**
     * @fontosdk
     */
    isDocumentFragment: typeof isDocumentFragment;
    /**
     * @fontosdk
     */
    isCharacterData: typeof isCharacterData;
};
export default domInfo;
