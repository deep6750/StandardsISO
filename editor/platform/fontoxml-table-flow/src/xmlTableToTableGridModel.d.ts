import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type TableDefinition from './TableDefinition';
import type TableGridModel from './TableGridModel/TableGridModel';
import type { TableColumnSpecification, TablePartSpecification } from './types';
/**
 * @remarks
 * Deserializes a XML table to a TableGridModel. Use this function only when
 * overriding the standard buildTableGridModel method on the TableDefinition.
 *
 * @fontosdk importable
 *
 * @param tableDefinition - The table definition to use
 * @param tableNode       - The table node to deserialize
 * @param blueprint       - The blueprint to use
 */
export default function xmlTableToTableGridModel(tableDefinition: TableDefinition, tableNode: FontoElementNode, blueprint: IDomFacade): TableGridModel | {
    /**
     * @fontosdk
     */
    error: Error;
};
