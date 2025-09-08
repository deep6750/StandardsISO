import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Convert the case of all text in the given range.
 *
 * @fontosdk
 *
 * @param casing         - Both 'uppercase' and 'lowercase' are supported. For backwards
 *                         compatibility you can use `true` for uppercase or `false` for lowercase.
 *                         Set to 'null' to let the function determine which casing is used.
 * @param selectionRange - The range in which the text need to be upper/lowercased.
 * @param blueprint      - The blueprint in which to execute the primitive.
 * @param format         - The format to use for the metadata, validation and synthesis.
 *
 * @returns The success of the primitive.
 */
declare function convertTextCase(casing: boolean | 'lowercase' | 'uppercase' | null, selectionRange: BlueprintRange, blueprint: Blueprint, format: Format): boolean;
export default convertTextCase;
