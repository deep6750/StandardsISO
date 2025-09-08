import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
import type { TableContextObject, TableDataObject } from './types';
/**
 * @remarks
 * This strategy creates a new column specifying node and inserts it before the
 * node found by the given XPath query.
 *
 * @fontosdk importable
 *
 * @param namespaceURI           - The namespace URI to use for creating the node
 * @param localName              - The local name of the node to create
 * @param insertBeforeXPathQuery - The XPath query to find the node before which the new node should be
 *                                 inserted
 *
 * @returns The new node
 */
declare function createCreateColumnSpecificationNodeStrategy(namespaceURI: string, localName: string, insertBeforeXPathQuery: XPathQuery | XQExpression): (context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => {
    /**
     * @fontosdk
     */
    insertBeforeNode: FontoNode | null;
    /**
     * @fontosdk
     */
    newColumnSpecificationNode: FontoElementNode;
};
export default createCreateColumnSpecificationNodeStrategy;
