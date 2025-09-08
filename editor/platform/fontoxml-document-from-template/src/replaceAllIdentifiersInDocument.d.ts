import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoDocumentNode } from 'fontoxml-dom-utils/src/types';
/**
 * @remarks
 * Generates new id attribute values for any nodes within the given documentNode,
 * according to the configuration specified in the {@link
 * ConfigurationValueTypes."unique-id-configurations"} configuration value.
 *
 * @fontosdk importable
 *
 * @param documentNode - The document node which to process
 * @param blueprint    - The blueprint in which to replace the placeholders
 */
export default function replaceAllIdentifiersInDocument(documentNode: FontoDocumentNode, blueprint: Blueprint): void;
