import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { TableCellContextObject, TableDataObject } from './types';
/**
 * @remarks
 * Converts a cell node found in a header row to a normal cell node.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace to use for creating a new node
 * @param localName    - The local name of the node to create
 */
export declare function createConvertHeaderCellNodeStrategy(namespaceURI: string, localName: string): (context: TableCellContextObject, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Converts a cell node which was a header to a normal cell node.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace to use for creating a new node
 * @param localName    - The local name of the node to create
 */
export declare function createConvertFormerHeaderCellNodeStrategy(namespaceURI: string, localName: string): (context: TableCellContextObject, data: TableDataObject, blueprint: Blueprint) => void;
