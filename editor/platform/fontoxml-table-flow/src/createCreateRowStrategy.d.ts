import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type { TableContextObject, TableDataObject } from './types';
/**
 * @remarks
 * This strategy creates a new row node and inserts it under a node based on table
 * configuration. When no containers are used, the node is inserted under the table
 * node itself. When container nodes are used, it gets inserted under the header
 * container if it is an header row, else it will be inserted under the body
 * container.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace URI to use for creating the node
 * @param localName    - The local name of the node to create
 *
 * @returns The new node
 */
declare function createCreateRowStrategy(namespaceURI: string, localName: string): (context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => FontoElementNode;
export default createCreateRowStrategy;
