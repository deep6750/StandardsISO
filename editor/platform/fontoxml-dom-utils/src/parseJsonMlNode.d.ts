import type { FontoDocumentNode, FontoNode, JsonMl } from './types';
/**
 * @remarks
 * Transform the given JsonML fragment into the corresponding DOM structure, using
 * the given document to create nodes.
 *
 * JsonML is always expected to be a JavaScript structure. If you have a string of
 * JSON, use JSON.parse first.
 *
 * @see {@link serializeNodeToJsonMl}
 *
 * @fontosdk importable
 *
 * @param jsonml   - The JsonML fragment to parse
 * @param document - The document to use to create nodes
 *
 * @returns The root node of the constructed DOM fragment
 */
export default function parseJsonMlNode(jsonml: JsonMl, document: FontoDocumentNode): FontoNode<'writable'>;
