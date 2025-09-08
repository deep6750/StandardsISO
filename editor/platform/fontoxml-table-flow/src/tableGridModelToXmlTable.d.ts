import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
import type TableDefinition from './TableDefinition';
import type TableGridModel from './TableGridModel/TableGridModel';
/**
 * @remarks
 * Serializes the TableGridModel to XML. Use this function only when overriding the
 * standard applyToDom method on the TableDefinition.
 *
 * @fontosdk importable
 *
 * @param tableDefinition - The table definition to use
 * @param tableGridModel  - The TableGridModel to be serialized
 * @param tableNode       - The table node to serialize to
 * @param blueprint       - The blueprint to use
 * @param _format         - The format to use
 */
export default function tableGridModelToXmlTable(tableDefinition: TableDefinition, tableGridModel: TableGridModel, tableNode: FontoElementNode, blueprint: Blueprint, _format: Format): boolean;
