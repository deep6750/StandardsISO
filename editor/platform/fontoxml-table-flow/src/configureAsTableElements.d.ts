import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type TableDefinition from './TableDefinition';
import type { TableElementsGenericOptions, TableElementsSharedOptions } from './types';
/**
 * @remarks
 * Configures the elements used in a table. This function is limited to configuring
 * only those elements that define the tables structure. Any elements like XHTML
 * caption and TEI head need to be configured separately.
 *
 * Cells will be configured as Frame when their default text container is set.
 * Else, cells will be configured as FrameWithBlock.
 *
 * This function sets the isContextMenuScopeBoundary option to true for the
 * table figure element, or for the table element if no table figure element is
 * present.
 *
 * The cell element menu button widgets are added based on the existence of
 * {@link ContextualOperation | contextual operations} on cell level. Make sure that only cell-specific
 * operations are added to the cell widget, so that users are only given options
 * relevant to them. Example on how you can add this element menu on the widget:
 *
 * ```
 *    configureProperties(sxModule, 'self::cell', {
 * 	contextualOperations: [
 * 		{ name: 'contextual-set-total-cell', hideIn: ['context-menu'] }
 * 	]
 * });
 * ```
 *
 * Check {@link
 * fonto-documentation/docs/configure/elements/configure-tables.xml#id-d8cde415-f9e0-ba0c-14a5-cdb5f92d647d
 * | our guide} for more information on table widgets. Example usage for the table
 * widgets:
 *
 * ```
 * configureAsTableElements(
 * 	sxModule,
 * 	{
 * 		table: {
 * 			localName: 'table'
 * 		},
 * 		cell: {
 * 			defaultTextContainer: 'p'
 * 		},
 * 		columnBefore: [
 * 			createIconWidget('clock-o', {
 * 				clickOperation: 'lcTime-value-edit',
 * 				tooltipContent: 'Click here to edit the duration'
 * 			})
 * 		],
 * 		rowBefore: [
 * 			createIconWidget('dot-circle-o', {
 * 				clickOperation: 'do-nothing'
 * 			})
 * 		],
 * 		showInsertionWidget: true,
 * 		showSelectionWidget: true,
 * 		isCollapsibleQuery: 'false()',
 * 		isInitiallyCollapsedQuery: 'true()',
 * 		columnsWidgetMenuOperations: [{ name: 'columns-delete' }],
 * 		rowsWidgetMenuOperations:[
 * 			{ contents: [{ name: 'do-nothing' }] },
 * 			{
 * 				contents: [
 * 					{ name: 'contextual-row-insert' },
 * 					{ name: 'contextual-row-after-insert' }
 * 				]
 * 			},
 * 			{ contents: [{ name: 'contextual-row-delete' }] }
 * 		]
 * 	},
 * 	tableDefinition
 * );
 * ```
 *
 * Tables can also be configured to be collapsible. Refer to {@link
 * fonto-documentation/docs/configure/elements/configure-tables.xml#id-6c3f43af-b40c-4fa3-ab47-f0fd2d4ab85c
 * | our guide} to learn more.
 *
 * @fontosdk importable
 *
 * @param sxModule                                - The sxModule to use for configuring the elements.
 * @param options                                 - Configuration options.
 * @param tableDefinition                         - The table definition to use.
 */
export default function configureAsTableElements(sxModule: SxModule, options: TableElementsGenericOptions & TableElementsSharedOptions, tableDefinition: TableDefinition): void;
