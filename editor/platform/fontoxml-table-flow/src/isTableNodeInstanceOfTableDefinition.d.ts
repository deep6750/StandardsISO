import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
/**
 * @remarks
 * This function can be used to test whether a given node is a table node or a tableFigure
 * node according to the given TableDefinition class. For example, a given node can
 * be tested whether it is an xhtml table node or not.
 *
 * @fontosdk importable
 *
 * @param domFacade            - DomFacade.
 * @param tableNode            - This should be either tableFigure node or table
 *                               node of {@link TablePartSelectors}. Otherwise it
 *                               returns false.
 * @param TableDefinitionClass - This is the class for the {@link TableDefinition}.
 *
 * @returns Whether it is a table node or tableFigure node according to the
 *          given TableDefinitionClass.
 */
export default function isTableNodeInstanceOfTableDefinition(domFacade: IDomFacade, tableNode: FontoNode, TableDefinitionClass: new (...args: unknown[]) => unknown): boolean;
