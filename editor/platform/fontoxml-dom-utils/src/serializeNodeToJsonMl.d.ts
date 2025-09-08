import type { FontoNode, JsonMl } from './types';
/**
 * @remarks
 * Creates a {@link JsonMl} representation for the given node.
 *
 * {@link JsonMl} is always expected to be a JavaScript structure. If you need a
 * string of JSON, use JSON.stringify afterwards.
 *
 * As Document nodes are not supported in {@link JsonMl}, pass
 * Document.documentElement if you need the {@link JsonMl} representation of a
 * complete document, otherwise the Document node will be represented as an
 * element with an unexpected nodeName. This will not round-trip.
 *
 * @see {@link parseJsonMlNode}
 *
 * @fontosdk importable
 *
 * @param node - Root node of the structure to convert.
 */
export default function serializeNodeToJsonMl(node: FontoNode<'readable'>): JsonMl;
