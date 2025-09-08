import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Converts an element to another, retaining attributes. Keeps all positions
 * intact.
 *
 * @fontosdk
 */
export default function convertElement(blueprint: Blueprint, nodeToConvert: FontoElementNode, newElementName: string, _format: Format): boolean;
