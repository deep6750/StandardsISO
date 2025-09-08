import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type TableDefinition from '../TableDefinition';
import type { TableCellData, TableColumnSpecification, TableSpecification } from '../types';
/**
 * @remarks
 * Creates a TableGridmodel, a generic way of describing a table.
 *
 * Inserting new cells will make the internal model be resized to hold the new
 * situation
 *
 * Initially, the value of all cells is null.
 *
 * @fontosdk
 */
declare class TableGridModel {
    private constructor();
    /**
     * @remarks
     * Returns the height of the table represented by this grid model.
     *
     * @fontosdk
     *
     * @returns The height of the table.
     */
    getHeight(): number;
    /**
     * @remarks
     * Returns the width of the table represented by this grid model.
     *
     * @fontosdk
     *
     * @returns The width of the table.
     */
    getWidth(): number;
}
export default TableGridModel;
