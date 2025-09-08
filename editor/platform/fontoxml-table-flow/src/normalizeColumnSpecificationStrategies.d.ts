import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { TableColumnContextObject, TableDataObject } from './types';
/**
 * @remarks
 * This strategy recreates the column name, based on a give base name on which the
 * column index is appended in the form "-0".
 *
 * @fontosdk importable
 *
 * @param baseName - The base name of the column
 */
export declare function createRecreateColumnName(baseName: string): (context: TableColumnContextObject, data: TableDataObject, blueprint: Blueprint) => void;
