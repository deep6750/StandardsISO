import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoDocumentNode } from 'fontoxml-dom-utils/src/types';
/**
 * @remarks
 * Replaces placeholders by their actual value. Placeholders are identified by the
 * text `{{placeHolderName}}` in the XML document's content. The value of each
 * placeholder is retrieved from the placeholderValues object using the value
 * between the brackets as the key.
 *
 * @fontosdk importable
 *
 * @param placeholderValues - The mapping object from placeHolderName to the actual value
 * @param documentNode      - The document node which to process
 * @param blueprint         - The blueprint in which to replace the placeholders
 */
export default function replacePlaceholdersWithValues(placeholderValues: {
    /**
     * @fontosdk
     */
    [key: string]: string;
}, documentNode: FontoDocumentNode, blueprint: Blueprint): void;
