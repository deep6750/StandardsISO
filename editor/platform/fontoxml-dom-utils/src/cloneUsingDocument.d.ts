import type { FontoDocumentNode } from './types';
/**
 * @remarks
 * Clones the given `sourceNode` using the `targetDocument` to create new nodes.
 *
 * If sourceNode is a document and the targetDocument already contains an error is
 * raised.
 *
 * If sourceNode or one of its descendants is of an unsupported type an error is
 * raised.
 *
 * Note that {@link CDATASection} nodes are transformed to {@link Text}.
 *
 * This can be used to copy a node from one DOM implementation to another, like
 * from slimdom to the browser dom and vice-versa.
 *
 * Use the {@link
 * https://developer.mozilla.org/en-US/docs/Web/API/Document/importNode |
 * importNode} method present on a Document for importing nodes across the same dom
 * implementation.
 *
 * @fontosdk importable
 *
 * @param sourceNode     - The source node to clone.
 * @param targetDocument - The target document in which to clone the node.
 *
 * @returns The result of the clone.
 */
export default function cloneUsingDocument(sourceNode: Document | Node, targetDocument: FontoDocumentNode<'writable'>): FontoDocumentNode<'writable'>;
