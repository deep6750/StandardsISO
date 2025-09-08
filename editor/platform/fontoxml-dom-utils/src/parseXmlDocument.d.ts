import type { FontoDocumentNode } from './types';
/**
 * @remarks
 * Parse a document serialized as XML to an instantiated XML document.
 *
 * @fontosdk importable
 *
 * @throws {@link Error}
 * If the XML could not be parsed, an error is thrown.
 *
 * @param xml - string containing the XML to parse
 *
 * @returns the document node of the parsed document
 */
export default function parseXmlDocument(xml: string): FontoDocumentNode<'writable'>;
