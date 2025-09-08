import type { FontoNode } from './types';
/**
 * @remarks
 * Change namespace prefixes of a node and all its descendants.
 *
 * This can be used if a source of XML might not use the same namespace prefixes as
 * the documents edited by Fonto.
 *
 * While it is certainly possible to use a number of prefixes for a certain
 * namespace uri, it might be better to stick to using same prefix everywhere.
 *
 * The getPrefixForUri should return the prefix for an uri, for example `html` for
 * `http://www.w3.org/1999/xhtml` if html elements should be serialized as
 * `html:div`. If the prefix should be absent, return null to make all html
 * elements 'div'.
 *
 * @fontosdk importable
 *
 * @throws {@link Error}
 * Throws namespace related errors if the prefix for xmlns attribute would be
 * renamed, or if prefixed attributes would lose their prefix.
 *
 * @param node            -
 * @param getPrefixForUri - Get called with a namespace uri and the 'current' prefix
 *
 * @returns
 */
export default function translateNamespacePrefixes(node: FontoNode<'readable'>, getPrefixForUri: (namespaceUri: string | null, prefix: string | null) => string | null): FontoNode<'writable'>;
