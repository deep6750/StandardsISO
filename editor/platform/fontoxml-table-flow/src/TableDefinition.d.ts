import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { FontoDocumentNode, FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { ContextualOperation, ContextualOperationMenuGroup } from 'fontoxml-operations/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
import type { XQConvertibleValue, XQExpression } from 'fontoxml-selectors/src/types';
import type TableGridModel from './TableGridModel/TableGridModel';
import type { TableCellContextObject, TableCellData, TableCellSpecification, TableColumnContextObject, TableColumnSpecification, TableContextObject, TableDataObject, TableDefinitionProperties, TablePartSelectors, TableRowContextObject, TableSpecification } from './types';
/**
 * @remarks
 * Base class for table definitions. Table implementations should inherit from
 * this class and call its constructor with options appropriate for the type of
 * table they represent.
 *
 * @fontosdk importable
 */
declare class TableDefinition {
    /**
     * @fontosdk
     */
    constructor(properties: TableDefinitionProperties);
}
export default TableDefinition;
