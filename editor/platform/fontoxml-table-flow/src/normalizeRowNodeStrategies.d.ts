import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { TableDataObject, TableRowContextObject } from './types';
/**
 * @remarks
 * Converts a normal row node to a header row node when it is a header row.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace to use for creating a new node
 * @param localName    - The local name of the node to create
 */
export declare function createConvertNormalRowNodeStrategy(namespaceURI: string, localName: string): (context: TableRowContextObject, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Converts a header row node to a normal row node when it was a header row.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace to use for creating a new node
 * @param localName    - The local name of the node to create
 */
export declare function createConvertFormerHeaderRowNodeStrategy(namespaceURI: string, localName: string): (context: TableRowContextObject, data: TableDataObject, blueprint: Blueprint) => void;
