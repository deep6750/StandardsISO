import type { DefaultTextContainerConfiguration } from 'fontoxml-base-flow/src/types';
import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { FontoDocumentNode, FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { CvkAllowExpansionInContentView, CvkWidget, CvkWidgetSubAreaByName } from 'fontoxml-families/src/types';
import type { ContextualOperation, ContextualOperationMenuGroup } from 'fontoxml-operations/src/types';
import type { XPathQuery, XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type TableGridModel from './TableGridModel/TableGridModel';
/**
 * @remarks
 * The border direction for a cell.
 *
 * @fontosdk importable
 */
export declare type TableCellBorderDirection = 'borderBottom' | 'borderLeft' | 'borderRight' | 'borderTop';
/**
 * @remarks
 * The selected border mode.
 * Determines which borders of the cell selection are affected.
 *
 * @fontosdk importable
 */
export declare type TableCellBorderMode = 'all' | 'bottom' | 'inner-horizontal' | 'inner-vertical' | 'inner' | 'left' | 'outer' | 'right' | 'top';
/**
 * @remarks
 * The affected borders for each cell in the selection.
 * The affected borders are based on the selected {@link TableCellBorderMode}.
 *
 * @fontosdk importable
 */
export declare type TableCellBordersByCellNodeId = {
    [key in NodeId]: {
        [key in TableCellBorderDirection]: boolean;
    };
};
/**
 * @fontosdk importable
 */
export declare type TablePartSelectors = {
    /**
     * @fontosdk
     */
    tableFigure?: XQExpression;
    /**
     * @fontosdk
     */
    table: XQExpression;
    /**
     * @fontosdk
     */
    headerContainer?: XQExpression;
    /**
     * @fontosdk
     */
    headerRow?: XQExpression;
    /**
     * @fontosdk
     */
    bodyContainer?: XQExpression;
    /**
     * @fontosdk
     */
    footerContainer?: XQExpression;
    /**
     * @fontosdk
     */
    row: XQExpression;
    /**
     * @fontosdk
     */
    cell: XQExpression;
    /**
     * @fontosdk
     */
    headerCell?: XQExpression;
    /**
     * @fontosdk
     */
    columnSpecificationGroup?: XQExpression;
    /**
     * @fontosdk
     */
    columnSpecification?: XQExpression;
    /**
     * @fontosdk
     */
    caption?: XQExpression;
};
/**
 * @fontosdk importable
 */
export declare type TablePartSpecification = {
    /**
     * @fontosdk
     */
    [specificationName: string]: boolean | number | string;
};
/**
 * @remarks
 * Specification object for the table itself.
 *
 * @fontosdk importable
 */
export declare type TableSpecification = TablePartSpecification & {
    /**
     * @remarks
     * Whether the table has borders
     *
     * @fontosdk
     */
    borders?: boolean;
};
/**
 * @remarks
 * Specification object for a table column.
 *
 * @fontosdk importable
 */
export declare type TableColumnSpecification = TablePartSpecification & {
    /**
     * @fontosdk
     */
    columnName?: string;
    /**
     * @fontosdk
     */
    columnNumber?: number;
    /**
     * @fontosdk
     */
    columnWidth?: string;
};
/**
 * @remarks
 * Specification object for a table cell.
 *
 * @fontosdk importable
 */
export declare type TableCellSpecification = TablePartSpecification & {
    /**
     * @remarks
     * Whether the cell has a separator (border) between it and the next column
     *
     * @fontosdk
     */
    columnSeparator?: boolean;
    /**
     * @remarks
     * Whether the cell has a separator (border) between it and the next row
     *
     * @fontosdk
     */
    rowSeparator?: boolean;
    /**
     * @fontosdk
     */
    horizontalAlignment?: string;
    /**
     * @fontosdk
     */
    verticalAlignment?: string;
};
/**
 * The properties to configure a TableDefinition.
 *
 * @fontosdk importable
 */
export declare type TableDefinitionProperties = {
    /**
     * @remarks
     * Whether the table has support for borders.
     *
     * @fontosdk
     */
    supportsBorders?: boolean;
    /**
     * @remarks
     * Whether to show borders if the table definition supports borders, but
     * there is no explicit value for `borders` set on the table specification.
     *
     * You can use an undefined value for tableSpecification.borders to model
     * and preserve a state such as a missing border-defining attribute or an
     * unsupported value. Refer to our CALS implementation for an example.
     *
     * Defaults to false
     *
     * @fontosdk
     */
    bordersFallback?: boolean;
    /**
     * @remarks
     * Whether the table cells have support for borders.
     *
     * @fontosdk
     */
    supportsCellBorder?: boolean;
    /**
     * @remarks
     * Whether the table has support for cell alignment.
     *
     * @fontosdk
     */
    supportsCellAlignment?: boolean;
    /**
     * @remarks
     * Whether the table allows spanning cells at the bottom without any empty row
     *
     * @fontosdk
     */
    supportsRowSpanningCellsAtBottom?: boolean;
    /**
     *
     * @fontosdk
     */
    columnsWidgetMenuOperations?: (ContextualOperation | ContextualOperationMenuGroup)[];
    /**
     *
     * @fontosdk
     */
    rowsWidgetMenuOperations?: (ContextualOperation | ContextualOperationMenuGroup)[];
    /**
     * @remarks
     * A map containing table parts' selectors
     * ```
     * {
     * 		table: xq`self::table`;
     *		row: xq`self::row`;
     *		cell: xq`self::cell`;
     * }
     * ```
     *
     * @fontosdk
     */
    tablePartSelectors: TablePartSelectors;
    /**
     * @remarks
     * A function which converts a given width to a HTML compatible width
     *
     * @fontosdk
     */
    widthToHtmlWidthStrategy?(width: string, allWidths: string[]): string;
    /**
     * @remarks
     * A function which adds up two given widths and returns the resulting width
     *
     * @fontosdk
     */
    addWidthsStrategy?(width1: string, width2: string): string;
    /**
     * @remarks
     * A function which divides a given width by two and returns the resulting width
     *
     * @fontosdk
     */
    divideByTwoStrategy?(width: string): string;
    /**
     * @remarks
     * A function which normalizes the widths of the columns after the number of
     * columns changed. You only need this when working with percentual-like widths.
     *
     * @fontosdk
     */
    normalizeColumnWidthsStrategy?(widths: string[]): string[];
    /**
     * @remarks
     * A function which will convert a given array of table-specific widths to an array
     * of fractions.
     *
     * @fontosdk
     */
    widthsToFractionsStrategy?(widths: string[]): number[];
    /**
     * @remarks
     * A function which will convert a given array of fractions to an array of
     * table-specific widths.
     *
     * @fontosdk
     */
    fractionsToWidthsStrategy?(percentages: number[]): string[];
    /**
     * @remarks
     * An XPath selector which returns true when given a table element
     *
     * @fontosdk
     */
    tableDefiningNodeSelector?: XPathTest | XQExpression;
    /**
     * @remarks
     * An XPath selector which returns true when given a cell element
     *
     * @fontosdk
     */
    cellDefiningNodeSelector?: XPathTest | XQExpression;
    /**
     * @remarks
     * An XPath selector which returns true when given any table element
     *
     * @fontosdk
     */
    tablePartsNodeSelector?: XPathTest | XQExpression;
    /**
     * @remarks
     * An XPath selector which returns true when given header row element.
     * If not specified, the default value is tablePartSelectors.headerRow
     *
     * @fontosdk
     */
    headerRowNodeSelector?: XPathTest | XQExpression;
    /**
     * @remarks
     * An XPath query returning all header row nodes
     *
     * @fontosdk
     */
    findHeaderRowNodesXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all body row nodes
     *
     * @fontosdk
     */
    findBodyRowNodesXPathQuery: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all footer row nodes
     *
     * @fontosdk
     */
    findFooterRowNodesXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all header container nodes
     *
     * @fontosdk
     */
    findHeaderContainerNodesXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all body container nodes
     *
     * @fontosdk
     */
    findBodyContainerNodesXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all footer container nodes
     *
     * @fontosdk
     */
    findFooterContainerNodesXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all column specification nodes
     *
     * @fontosdk
     */
    findColumnSpecificationNodesXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all cell nodes found in a row
     *
     * @fontosdk
     */
    findCellNodesXPathQuery: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all nodes found inside the table element before nodes
     * which do not define table layout (caption, head, etc.)
     *
     * @fontosdk
     */
    findNonTableNodesPrecedingRowsXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning all nodes found inside the table element after nodes
     * which do not define table layout
     *
     * @fontosdk
     */
    findNonTableNodesFollowingRowsXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning the related column names for a given cell
     *
     * @fontosdk
     */
    getColumnIdentifiersXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning the column datas for a given cell
     *
     * @fontosdk
     */
    getColumnDataForCellXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning the number of columns found in a given table
     *
     * @fontosdk
     */
    getNumberOfColumnsXPathQuery: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning the row span for a given cell
     *
     * @fontosdk
     */
    getRowSpanForCellNodeXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An XPath query returning the column span for a given cell
     *
     * @fontosdk
     */
    getColumnSpanForCellNodeXPathQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * An {@link XPathQuery} that should return the styling for the cell. For more
     * details see {@link cellStylingTranslationQuery}.
     *
     * @fontosdk
     */
    cellStylingTranslationQuery?: TableCellStylingTranslationQuery;
    /**
     * @remarks
     * An array of strategies normalizing container nodes
     *
     * @fontosdk
     */
    normalizeContainerNodeStrategies?: ((context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => void)[];
    /**
     * @remarks
     * An array of strategies normalizing row nodes
     *
     * @fontosdk
     */
    normalizeRowNodeStrategies?: ((context: TableRowContextObject, data: TableDataObject, blueprint: Blueprint) => void)[];
    /**
     * @remarks
     * An array of strategies normalizing cell nodes
     *
     * @fontosdk
     */
    normalizeCellNodeStrategies?: ((context: TableCellContextObject, data: TableDataObject, blueprint: Blueprint) => void)[];
    /**
     * @remarks
     * An array of strategies normalizing column specifications
     *
     * @fontosdk
     */
    normalizeColumnSpecificationStrategies?: ((context: TableColumnContextObject, data: TableDataObject, blueprint: Blueprint) => void)[];
    /**
     * @remarks
     * An function which is used in a javascript Array.find to find the next column
     * specification node, returning false if no following node can be found
     *
     * @fontosdk
     */
    findNextColumnSpecification?(columnIndex: number, columnSpecification: TableColumnSpecification, columnSpecificationIndex: number, columnSpecifications: TableColumnSpecification[]): boolean;
    /**
     * @remarks
     * An function which returns a default column specification as an object
     *
     * @fontosdk
     */
    getDefaultColumnSpecificationStrategy?(context: {
        /**
         * @fontosdk
         */
        columnIndex: number;
    }): TableColumnSpecification;
    /**
     * @remarks
     * An function which returns a default cell specification as an object
     *
     * @fontosdk
     */
    getDefaultCellSpecificationStrategy?(context: {
        /**
         * @fontosdk
         */
        rowIndex: number;
        /**
         * @fontosdk
         */
        columnIndex: number;
        /**
         * @fontosdk
         */
        columnCount: number;
    }): TableCellSpecification;
    /**
     * @fontosdk
     */
    createCellNodeStrategy(context: {
        /**
         * @fontosdk
         */
        node: FontoDocumentNode;
    }, data: TableCellData, blueprint: Blueprint | null): FontoElementNode;
    /**
     * @remarks
     * An strategy creating a new row node, appending it as child to the table or
     * appropriate container node and returning it
     *
     * @fontosdk
     */
    createRowStrategy(context: TableContextObject, data: TableDataObject, blueprint: Blueprint): FontoElementNode;
    /**
     * @remarks
     * An strategy creating a new column specification node, appending it as child to
     * the table node and returning it. Omit to not create any column specifications.
     *
     * @fontosdk
     */
    createColumnSpecificationNodeStrategy?(context: TableContextObject, data: TableDataObject, blueprint: Blueprint): {
        /**
         * @fontosdk
         */
        insertBeforeNode: FontoNode | null;
        /**
         * @fontosdk
         */
        newColumnSpecificationNode: FontoElementNode;
    };
    /**
     * @remarks
     * An array of strategies for getting attribute values from a table node
     *
     * @fontosdk
     */
    getTableSpecificationStrategies?: ((context: {
        /**
         * @fontosdk
         */
        node: FontoElementNode;
    }, data: unknown, blueprint: IDomFacade) => TableSpecification)[];
    /**
     * @remarks
     * An array of strategies for getting attribute values from a column specification
     * node
     *
     * @fontosdk
     */
    getColumnSpecificationStrategies?: ((context: {
        /**
         * @fontosdk
         */
        node: FontoElementNode;
        /**
         * @fontosdk
         */
        columnIndex: number;
    }, data: unknown, blueprint: IDomFacade) => TableColumnSpecification)[];
    /**
     * @remarks
     * An array of strategies for getting attribute values from a cell node
     *
     * @fontosdk
     */
    getCellSpecificationStrategies?: ((context: {
        /**
         * @fontosdk
         */
        node: FontoElementNode;
    }, data: unknown, blueprint: IDomFacade) => TableCellSpecification)[];
    /**
     * @remarks
     * An array of strategies for setting attributes on a table node
     *
     * @fontosdk
     */
    setTableNodeAttributeStrategies?: ((context: TableContextObject, data: TableDataObject, blueprint: Blueprint) => void)[];
    /**
     * @remarks
     * An array of strategies for setting attributes on a column specification node
     *
     * @fontosdk
     */
    setColumnSpecificationNodeAttributeStrategies?: ((context: TableColumnContextObject, data: TableDataObject, blueprint: Blueprint) => void)[];
    /**
     * @remarks
     * An array of strategies for setting attributes on a row node
     *
     * @fontosdk
     */
    setRowNodeAttributeStrategies?: ((context: TableRowContextObject, data: TableDataObject, blueprint: Blueprint) => void)[];
    /**
     * @remarks
     * An array of strategies for setting attributes on a cell node
     *
     * @fontosdk
     */
    setCellNodeAttributeStrategies?: ((context: TableCellContextObject, data: TableDataObject, blueprint: Blueprint) => void)[];
};
/**
 * @remarks
 * The context object passed to strategies that deal with the table node
 *
 * @fontosdk importable
 */
export declare type TableContextObject = {
    /**
     * @remarks
     * The table element
     *
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @remarks
     * The specification for the table
     *
     * @fontosdk
     */
    specification: TableSpecification;
    /**
     * @remarks
     * Whether attributes should always be set.
     *
     * @fontosdk
     */
    forceSettingAttributes?: boolean;
};
/**
 * @remarks
 * The context object passed to strategies that deal with column nodes
 *
 * @fontosdk importable
 */
export declare type TableColumnContextObject = {
    /**
     * @remarks
     * The column specification element, or when used in
     * normalizeColumnSpecificationStrategies the table element (as column
     * elements may not have been created at that point).
     *
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @remarks
     * The specification for the column
     *
     * @fontosdk
     */
    specification: TableColumnSpecification;
    /**
     * @remarks
     * The index of the column
     *
     * @fontosdk
     */
    columnIndex: number;
    /**
     * @remarks
     * Whether attributes should always be set.
     *
     * @fontosdk
     */
    forceSettingAttributes?: boolean;
};
/**
 * @remarks
 * The context object passed to strategies that deal with row nodes
 *
 * @fontosdk importable
 */
export declare type TableRowContextObject = {
    /**
     * @remarks
     * The row element
     *
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @remarks
     * The index of the row
     *
     * @fontosdk
     */
    rowIndex: number;
    /**
     * @remarks
     * Whether attributes should always be set.
     *
     * @fontosdk
     */
    forceSettingAttributes?: boolean;
};
/**
 * @remarks
 * The context object passed to strategies that deal with table cell nodes
 *
 * @fontosdk importable
 */
export declare type TableCellContextObject = {
    /**
     * @remarks
     * The table cell element
     *
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @remarks
     * The specification object for the table cell.
     *
     * @fontosdk
     */
    specification: TableCellSpecification;
    /**
     * @remarks
     * The index of the first row in which the cell is located
     *
     * @fontosdk
     */
    rowIndex: number;
    /**
     * @remarks
     * The index of the first column in which the cell is located
     *
     * @fontosdk
     */
    columnIndex: number;
    /**
     * @remarks
     * The size of the cell in rows and columns.
     *
     * @fontosdk
     */
    size: {
        /**
         * @fontosdk
         */
        rows: number;
        /**
         * @fontosdk
         */
        columns: number;
    };
    /**
     * @remarks
     * The origin of the cell.
     *
     * @fontosdk
     */
    origin: {
        /**
         * @fontosdk
         */
        row: number;
        /**
         * @fontosdk
         */
        column: number;
    };
    /**
     * @remarks
     * Whether attributes should always be set.
     *
     * @fontosdk
     */
    forceSettingAttributes?: boolean;
};
/**
 * @remarks
 * The data object which will be passed to strategies.
 *
 * @fontosdk importable
 */
export declare type TableDataObject = {
    /**
     * @remarks
     * The header row nodes or an empty array
     *
     * @fontosdk
     */
    headerRowNodes: FontoNode[];
    /**
     * @remarks
     * The body row nodes or an empty array
     *
     * @fontosdk
     */
    bodyRowNodes: FontoNode[];
    /**
     * @remarks
     * The footer row nodes or an empty array
     *
     * @fontosdk
     */
    footerRowNodes: FontoNode[];
    /**
     * @remarks
     * A concatenation of all rows
     *
     * @fontosdk
     */
    allRowNodes: FontoElementNode[];
    /**
     * @remarks
     * The header container node or null
     *
     * @fontosdk
     */
    headerContainerNode: FontoNode | null;
    /**
     * @remarks
     * The body container node or null
     *
     * @fontosdk
     */
    bodyContainerNode: FontoNode | null;
    /**
     * @remarks
     * The footer container node or null
     *
     * @fontosdk
     */
    footerContainerNode: FontoNode | null;
    /**
     * @remarks
     * The table specification or null
     *
     * @fontosdk
     */
    tableSpecification: TableSpecification | null;
    /**
     * @remarks
     * The column specifications or an empty array
     *
     * @fontosdk
     */
    columnSpecifications: TableColumnSpecification[];
    /**
     * @remarks
     * The table node
     *
     * @fontosdk
     */
    tableNode: FontoElementNode;
    /**
     * @remarks
     * The table height or -1
     *
     * @fontosdk
     */
    tableHeight: number;
    /**
     * @remarks
     * The table width or -1
     *
     * @fontosdk
     */
    tableWidth: number;
    /**
     * @remarks
     * The header row count
     *
     * @fontosdk
     */
    headerRowCount: number;
    /**
     * @remarks
     * The last header row index
     *
     * @fontosdk
     */
    lastHeaderRowIndex: number;
};
/**
 * @fontosdk importable
 */
export declare type TableCellData = {
    /**
     * @fontosdk
     */
    columnName?: string;
    /**
     * @fontosdk
     */
    columnSeparator?: boolean;
    /**
     * @fontosdk
     */
    horizontalAlignment?: string;
    /**
     * @fontosdk
     */
    nameEnd?: string;
    /**
     * @fontosdk
     */
    nameStart?: string;
    /**
     * @fontosdk
     */
    rowSeparator?: boolean;
    /**
     * @fontosdk
     */
    verticalAlignment?: string;
};
/**
 * The set of options that are shared by all table element configuration:
 *
 * - {@link configureAsCalsTableElements}
 * - {@link configureAsXhtmlTableElements}
 * - {@link configureAsTeiTableElements}
 * - {@link configureAsBasicTableElements}
 * - {@link configureAsSimpletableTableElements}
 * - {@link configureAsTableElements}
 *
 * Please see those respective functions for which _other_ options they accept.
 *
 * @fontosdk importable
 */
export declare type TableElementsSharedOptions = {
    /**
     * @remarks
     * Defines the availability of expansion of a table.
     *
     * @fontosdk
     */
    allowExpansionInContentView?: CvkAllowExpansionInContentView;
    /**
     * @remarks
     * The priority to set for the configured elements.
     *
     * @fontosdk
     */
    priority?: number;
    /**
     * @remarks
     * To add insertion buttons which insert a column or a
     * row to a specific place, default false.
     *
     * @fontosdk
     */
    showInsertionWidget?: boolean;
    /**
     * @remarks
     * To add selection bars which select columns and
     * rows, and provide operations popover. Beside that, the selection widgets
     * have numbers and letter to let users count rows and columns. Default false.
     *
     * @fontosdk
     */
    showSelectionWidget?: boolean;
    /**
     * @remarks
     * Used to add one or multiple widgets before each
     * column. The context node for these widgets will be
     * either the column specification element, or if that
     * doesn't exist, the first cell of that column.
     * {@link
     * fonto-documentation/docs/generated-content/editor-api/index.xml#id-cd5577eb-9790-92d6-e3ac-8d1554fe6b12
     * | All widgets} are supported.
     *
     * @fontosdk
     */
    columnBefore?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Used to add a single icon widget before each row
     * using {@link createIconWidget}. Row widgets are
     * linked to the row elements of the table. Any widget
     * can be added but only icon widget is supported.
     *
     * @fontosdk
     */
    rowBefore?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * To configure table widget menu for columns. It accepts an array of
     * {@link ContextualOperation}s, but only supports "name" and "contents"
     * properties. It is allowed to have only one layer of menu.
     *
     * @fontosdk
     */
    columnsWidgetMenuOperations?: (ContextualOperation | ContextualOperationMenuGroup)[] | null;
    /**
     * @remarks
     * To configure table widget menu for rows. It accepts
     * an array of {@link ContextualOperation}s, but only
     * supports "name" and "contents" properties. It is
     * allowed to have only one layer of menu.
     *
     * @fontosdk
     */
    rowsWidgetMenuOperations?: (ContextualOperation | ContextualOperationMenuGroup)[] | null;
    /**
     * @remarks
     * When set to true (default value), the default context menu for tables
     * will be applied to the table. When setting this property to false the
     * default context menu will be removed.
     *
     * @fontosdk
     */
    useDefaultContextMenu?: boolean;
    /**
     * @remarks
     * The {@link XPathQuery} or {@link XQExpression} to
     * determine whether or not a table has the ability to
     * be collapsible. Optional, defaults to 'false()'.
     * $rowCount and $columnCount helper variables can
     * optionally be used in this XPath expression which
     * evaluate to the total rows and total columns in a
     * table.
     *
     * @fontosdk
     */
    isCollapsibleQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * The {@link XPathQuery} or {@link XQExpression} to
     * determine whether or not a table should initially
     * start off as collapsed. Tables must first have the
     * ability to be collapsible with isCollapsibleQuery.
     * Optional, defaults to 'true()'. $rowCount and
     * $columnCount helper variables can optionally be
     * used in this XPath expression which evaluate to the
     * total rows and total columns in a table.
     *
     * @fontosdk
     */
    isInitiallyCollapsedQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * The showTableWidgetsWhen option may be used to control when the table widgets
     * should be visible. This affects the
     * {@link TableElementsSharedOptions.showInsertionWidget | showInsertionWidget},
     * {@link TableElementsSharedOptions.showSelectionWidget | showSelectionWidget},
     * {@link TableElementsSharedOptions.columnBefore | columnBefore},
     * {@link TableElementsSharedOptions.rowBefore | rowBefore} and cell widgets. Possible values are:
     * - `has-focus`: This is the default value. When user focuses on a table,
     * widgets become visible.
     * - `has-focus-or-hover`: When user focuses on a table or put mouse over a table,
     * widgets become visible.
     * - `always`: The widgets are always visible except cell widgets. The cell widgets
     * are still visible when the user focus on cells or put mouse over cells.
     *
     * @fontosdk
     */
    showTableWidgetsWhen?: 'always' | 'has-focus-or-hover' | 'has-focus';
};
/**
 * @remarks
 * The options accepted by {@link configureAsTableElements}. Please see
 * {@link TableElementsSharedOptions} for more information on the other
 * options accepted by this function.
 *
 * @fontosdk importable
 */
export declare type TableElementsGenericOptions = {
    /**
     * @remarks
     * Configuration options for cells.
     *
     * @fontosdk
     */
    cell?: {
        /**
         * @remarks
         * The default text container to set for a cell.
         *
         * @fontosdk
         */
        defaultTextContainer?: DefaultTextContainerConfiguration | string | null | undefined;
    };
    /**
     * @remarks
     * Configuration options for header cells.
     *
     * @fontosdk
     */
    headerCell?: {
        /**
         * @remarks
         * The default text container to set for a header
         * cell.
         *
         * @fontosdk
         */
        defaultTextContainer?: DefaultTextContainerConfiguration | string | null | undefined;
    };
};
/**
 * @remarks
 * An XPath query which you can use to style the background color and the
 * borders of a cell. For example if you have a style attribute on your cell
 * node, then you can use this query to translate the properties on that
 * attribute to actual styling on the cell.
 *
 * The query is expected to return an XQuery map of the shape of {@link
 * TableCellStylingOptions}.
 *
 * Note that cellStylingTranslationQuery is currently only implemented for XHTML
 * and does not work together with any of the other border options in the
 * `XhtmlTableDefinition`. So you need to pay extra attention to a few points:
 *
 * - We provide `cellNode` in the query as the first parameter but you can set
 *   the borders correctly according to the attributes of cell node and/or even
 *   table node.
 * - When you have cellStylingTranslationQuery, there will be no border around
 *   the table. If your table has surrounding border, you should set borders to
 *   the cells on the edge of your table. The second parameter of the
 *   cellStylingTranslationQuery is `tableEdge` and it consists of the
 *   information regarding the cell is on top, right, bottom and left edge or
 *   not:
 *
 * ```xq
 * map {
 *     "topEdge": true(),
 *     "rightEdge": true(),
 *     "bottomEdge": false(),
 *     "leftEdge": false(),
 * }
 * ```
 *
 * - If you want your newly inserted table to have a default type of border, you
 *   need to update your table insertion operation.
 * - When you have cellStylingTranslationQuery, there is no use of the buttons to
 *   change borders in the default table context menu and the {@link TableToolbar}
 *   and we hide them by default.
 *
 * ## Example
 *
 * ```xq
 * declare %public function app:evaluateBorderStyle(
 * 	$style as xs:string?,
 * 	$width as xs:string?,
 * 	$isEdge as xs:boolean,
 * 	$hasTableBorder as xs:boolean
 * ) as map(*) {
 * 	if ((not($style) or ($style = "none" and $isEdge)) and $hasTableBorder)
 * 		then map {
 * 			"width": "1px",
 * 			"style": "ridge"
 * 		}
 * 		else map {
 * 			"width": $width,
 * 			"style": $style
 * 		}
 * };
 *
 * declare %public function app:cellStylingTranslationQuery(
 * 	$cellNode as node(),
 * 	$tableEdges as map(xs:string, xs:boolean)
 * ) as map(*) {
 * 	let $hasTableBorder := number($cellNode/ancestor::table[1]/@border) = 1
 * 	let $styles := app:parseStyleAttribute(string($cellNode/@style))
 * 	return map {
 * 		"borderTop": app:evaluateBorderStyle(
 * 			$styles("border-top-style"),
 * 			$styles("border-top-width"),
 * 			$tableEdges?topEdge,
 * 			$hasTableBorder
 * 		),
 * 		"borderBottom": app:evaluateBorderStyle(
 * 			$styles("border-bottom-style"),
 * 			$styles("border-bottom-width"),
 * 			$tableEdges?bottomEdge,
 * 			$hasTableBorder
 * 		),
 * 		"borderLeft": app:evaluateBorderStyle(
 * 			$styles("border-left-style"),
 * 			$styles("border-left-width"),
 * 			$tableEdges?leftEdge,
 * 			$hasTableBorder
 * 		),
 * 		"borderRight": app:evaluateBorderStyle(
 * 			$styles("border-right-style"),
 * 			$styles("border-right-width"),
 * 			$tableEdges?rightEdge,
 * 			$hasTableBorder
 * 		),
 * 		"backgroundColor": if( tokenize($styles("background-color"), ',\s*') => string-join(',') = ("#000000", 'rgb(128,128,128)') )
 * 			then if( $styles("background-color") = "#000000")
 * 				then "rgba(0, 0, 0, 0.3)" (:~ color compatible with Fonto ~:)
 * 				else "rgba(128, 128, 128, 0.4)") (:~ color compatible with Fonto ~:)
 * 			else
 * 				$styles("background-color")
 * 	}
 * };
 * ```
 *
 * For if you use the same attribute as in the example above, here we will also give an example on parsing the style attribute:
 *
 * ```xq *
 * declare variable  $styleOptions := ('none', 'hidden', 'dotted', 'dashed', 'solid', 'double', 'groove', 'ridge', 'inset', 'outset');
 *
 * declare %private function app:splitBorderProperty($name as xs:string, $style as xs:string) {
 * 	let $properties := tokenize($style, '\s+')[not(. = '')]
 * 	let $borderStyleValue := $properties[. = $styleOptions][1]
 * 	let $borderWidthValue := $properties[ends-with(., 'px')][1]
 * 	let $borderStyle := if ($borderStyleValue) then map:entry(concat($name, '-style'), $borderStyleValue) else ()
 * 	let $borderWidth := if ($borderWidthValue) then map:entry(concat($name, '-width'), $borderWidthValue) else ()
 * 	return ($borderStyle, $borderWidth)
 * };
 *
 * (: All stylings related to {@link https://developer.mozilla.org/en-US/docs/Web/CSS/border | borders}
 * will be parsed to a map which its key is border-{top/right/bottom/left}-{style/width} and its
 * value is the related border value. The stylings other than borders will be parsed as a
 * key and a value pair directly. :)
 * declare %public function app:parseStyleAttribute($style as xs:string) as map(*) {
 * 	let $properties := tokenize($style, ';\s*')[not(. = '') and contains(., ":")]
 * 	return map:merge(for $style in reverse($properties) return
 * 		let $key := normalize-space(substring-before($style, ":"))
 * 		let $value := normalize-space(substring-after($style, ":"))
 * 		return if ($key = "border-style")
 * 			then (map:entry("border-top-style", $value),
 * 				map:entry("border-bottom-style", $value),
 * 				map:entry("border-left-style", $value),
 * 				map:entry("border-right-style", $value))
 * 			else if ($key = "border-width")
 * 			then (map:entry("border-top-width", $value),
 * 				map:entry("border-bottom-width", $value),
 * 				map:entry("border-left-width", $value),
 * 				map:entry("border-right-width", $value))
 * 			else if ($key = "border")
 * 			then (app:splitBorderProperty("border-top", $value),
 * 				app:splitBorderProperty("border-bottom", $value),
 * 				app:splitBorderProperty("border-left", $value),
 * 				app:splitBorderProperty("border-right", $value))
 * 			else if ($key = ("border-top", "border-bottom", "border-left", "border-right"))
 * 				then app:splitBorderProperty($key, $value)
 * 				else map:entry($key, $value)
 * 	)
 * };
 * ```
 *
 * @fontosdk importable
 *
 * @param cellNode -
 *
 * @returns The options, that you can use to style the cell
 */
export declare type TableCellStylingTranslationQuery = XPathQuery | XQExpression;
/**
 * @fontosdk importable
 */
export declare type TableCellStylingOptions = {
    /**
     * @remarks
     * For the background color you can use any color value CSS allows. You do need to
     * make sure that the color has enough contrast with your text color. To check if
     * your contrast ratio is high enough, you can use
     * https://webaim.org/resources/contrastchecker/. It should at least pass AA. If
     * the contrast ratio isn’t high enough, you can either change the lightness or
     * decrease the opacity of your original color.
     *
     * @fontosdk
     */
    backgroundColor: string;
    /**
     * @remarks
     * Set the style and/or width of your top border
     *
     * @fontosdk
     */
    borderTop: TableCellBorderStylingOptions;
    /**
     * @remarks
     * Set the style and/or width of your bottom border
     *
     * @fontosdk
     */
    borderBottom: TableCellBorderStylingOptions;
    /**
     * @remarks
     * Set the style and/or width of your left border
     *
     * @fontosdk
     */
    borderLeft: TableCellBorderStylingOptions;
    /**
     * @remarks
     * Set the style and/or width of your right border
     *
     * @fontosdk
     */
    borderRight: TableCellBorderStylingOptions;
};
/**
 * @fontosdk importable
 */
export declare type TableCellBorderStylingOptions = {
    /**
     * @remarks
     * The border style, only the values: 'solid', 'dashed', 'dotted', 'double',
     * 'ridge', 'groove', 'outset', 'inset', 'none'. This is similar to the options in
     * css, except 'hidden' is not part of it.
     *
     * @fontosdk
     */
    style: 'dashed' | 'dotted' | 'double' | 'groove' | 'inset' | 'none' | 'outset' | 'ridge' | 'solid';
    /**
     * @remarks
     * The border width, only the values '1px', '2px', '3px', '4px' and '5px' are
     * allowed.
     *
     * @fontosdk
     */
    width: '1px' | '2px' | '3px' | '4px' | '5px';
};
