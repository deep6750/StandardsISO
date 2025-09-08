import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { TableCellData } from './types';
/**
 * @remarks
 * This strategy creates a new cell node and returns it.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace URI to use for creating the node
 * @param localName    - The local name of the node to create
 */
declare function createCreateCellNodeStrategy(namespaceURI: string, localName: string): (context: {
    /**
     * @fontosdk
     */
    node: FontoNode;
}, data: TableCellData, blueprint: Blueprint | null) => FontoElementNode;
export default createCreateCellNodeStrategy;
