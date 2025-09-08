import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { TableContextObject, TableDataObject } from './types';
/**
 * @remarks
 * This strategy adds a body container to the table if there is no existing body
 * container. Body rows will be moved into this container.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace URI to use for creating the node
 * @param localName    - The local name of the node to create
 */
export declare function createAddBodyContainerNodeStrategy(namespaceURI: string, localName: string): (context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * This strategy adds a header container to the table if there is no existing
 * header container. Header rows will be moved into this container.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace URI to use for creating the node
 * @param localName    - The local name of the node to create
 */
export declare function createAddHeaderContainerNodeStrategy(namespaceURI: string, localName: string): (context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Removes a body container if present and moves the rows contained by it to the
 * table element. Does nothing if there is no body container.
 *
 * @fontosdk importable
 */
export declare function createRemoveBodyContainerNodeStrategy(): (context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Removes a footer container if present and moves the rows contained by it to the
 * body container if present, else to the table element. Does nothing if there is
 * no header container.
 *
 * @fontosdk importable
 */
export declare function createRemoveFooterContainerNodeStrategy(): (context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Removes a header container if present and moves the rows contained by it to the
 * body container if present, else to the table element. Does nothing if there is
 * no footer container.
 *
 * @fontosdk importable
 */
export declare function createRemoveHeaderContainerNodeStrategy(): (context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => void;
