import type { DefaultTextContainerConfiguration } from 'fontoxml-base-flow/src/types';
import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { FdsPositionSpec } from 'fontoxml-design-system/src/types';
import type { FontoNode, JsonMl } from 'fontoxml-dom-utils/src/types';
import type { ContextualOperation, ContextualOperationMenuGroup, ContextualOperationMenuItemWithDrop, ContextualOperationSetByName, OperationData, OperationName } from 'fontoxml-operations/src/types';
import type { XPathQuery, XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { JsonMlRenderer, NodeProxy } from 'fontoxml-templated-views/src/types';
/**
 * @summary
 * What kind of quotes should be inserted.
 *
 * @remarks
 *
 * Languages and organizations have different styles of quotation marks. This
 * configuration option can be used to indicate which ones should be used where.
 *
 * If configured, these quotes are inserted automatically in place of the `'`
 * and `"` characters when they are typed on the keyboard. The two strings set
 * for each are used as the start and the end characters, respectively.
 *
 * To undo the replacement and insert a plain `'` or `"` character, you can
 * either press backspace once directly after typing the character, or use the
 * normal undo functionality. Both will restore the character that was
 * originally typed.
 *
 * This configuration applies to the targeted element and all of its
 * descendants, except if those descendants define their own configuration.
 *
 * To disable smart quote replacement in specific elements, you can set the
 * configuration for these elements to use the original characters as their own
 * replacements. With this configuration, the characters will not be replaced.
 * You can also use this to disable either type of quote while still allowing
 * replacement of the other.
 *
 * @example
 * ```js
 * configureProperties(sxModule, xq`self::*[@xml:lang="en-EN"]`, {
 *     quoteStyle: {
 *         single: ['‘', '’'],
 *         double: ['“', '”'],
 *     }
 * });
 * configureProperties(sxModule, xq`self::*[@xml:lang="fr-FR"]`, {
 *     quoteStyle: {
 *         single: ['‘', '’'],
 *         double: ['“', '”'],
 *     }
 * });
 *
 * // Turn it off for codeblocks or any preformatted text where authors will
 * // want to insert " instead of “ or ”
 * configureProperties(sxModule, xq`self::codeblock`, {
 *     quoteStyle: {
 *         single: ["'", "'"],
 *         double: ['"', '"'],
 *     }
 * });
 * ```
 *
 * @fontosdk importable
 */
export declare type CvkQuoteStyleConfiguration = {
    /**
     * @fontosdk
     */
    single: [
        string,
        string
    ];
    /**
     * @fontosdk
     */
    double: [
        string,
        string
    ];
};
/**
 * @remarks
 * An XQuery function to resolve the reference for the inclusion family.
 *
 * That function must be created in an XQuery module, and it should return the
 * result of calling the {@link fonto-doc-load:resolve-content-reference}
 * function declared in the namespace
 * `"http://www.fontoxml.com/functions/document-loading"`
 *
 * See {@link fonto-doc-load:resolve-content-reference} for examples.
 *
 * @fontosdk importable
 */
export declare type CvkResolveReferenceFunction = {
    /**
     * @fontosdk
     */
    functionName: string;
    /**
     * @fontosdk
     */
    namespaceUri: string;
};
/**
 * @remarks
 * Describes whether copying any part of the element will automatically add all
 * descendants to the clipboard as well. Normally, copying a selection only
 * includes elements up to (but not including) either the first element that
 * fully contains the selection or the closest block, whichever is outermost.
 * The {@link AddParentOnCopy} property can be used to include more elements,
 * but only content within the selection is copied. If the
 * `addDescendantsOnCopy` property is set to `true` on one of the copied
 * elements, however, all descendants of that element are included on the
 * clipboard. The result is as if the selection was automatically expanded to
 * include the full element.
 *
 * This can be used in cases where you want to ensure a given node is always
 * copied as a complete structure, including all descendants. For example,
 * consider a `person` element where copying any selection of it or its parts
 * should always include the full person structure:
 *
 * ```
 * configureProperties(sxModule, 'self::person', {
 *     addDescendantsOnCopy: true
 * });
 * ```
 *
 * In such cases you may also want to configure the {@link CvkAddParentOnCopy}
 * property on any relevant children (and possibly deeper descendants) of such
 * elements. This property indicates that the parent element should also be
 * copied if the selection is completely contained inside it.
 *
 * Default value is false. This is automatically set to true for tables, as
 * copying and pasting partial tables is not currently supported.
 *
 * @see {@link CvkAddParentOnCopy}
 *
 * @fontosdk importable
 */
export declare type CvkAddDescendantsOnCopy = boolean;
/**
 * @remarks
 * Describes whether copying the element will automatically add the parent
 * element to the clipboard as well. Normally, copying a selection only includes
 * elements up to (but not including) either the first element that fully
 * contains the selection or the closest block, whichever is outermost.
 *
 * In some cases, you may want to copy a more complete structure. For example,
 * when copying an image in a schema that distinguishes inline and block-level
 * images by their surrounding element, you can use this property to ensure that
 * element is included on the clipboard:
 *
 * ```
 * configureProperties(sxModule, 'self::image[parent::fig]', {
 *     addParentOnCopy: true
 * });
 * ```
 *
 * Note that, by default, only content inside of the selection is copied to the
 * clipboard. Use the {@link CvkAddDescendantsOnCopy} property to include all
 * descendants of a given element when part of that element is copied.
 *
 * Default value is false. This is automatically set to true for table parts and
 * list items.
 *
 * @see {@link CvkAddDescendantsOnCopy}
 *
 * @fontosdk importable
 */
export declare type CvkAddParentOnCopy = boolean;
/**
 * @remarks
 * Describes whether any elements inside this element and the element itself may
 * offer the expanded view. Tables can have an expanded view. Note that you
 * should configure this on the outermost element of your table e.g. table
 * element in CALS tables, table element in XHTML tables, table element in TEI
 * tables and simpletable element in simple tables. This should be set to false
 * for elements that are rendered as multiple columns, where block content can
 * occur horizontally next to other content. Setting allowExpansionInContentView
 * to true for elements that are rendered as multiple columns may introduce
 * unexpected visual issues.
 *
 * Default value is true.
 *
 * @fontosdk importable
 */
export declare type CvkAllowExpansionInContentView = boolean;
/**
 * @remarks
 * The padding option can be used to create more visual space around a node. It
 * currently has two possible values:
 *
 * - null, The default, meaning no special padding will be visualized
 * - 'normal', A slight padding will be present around the node
 *
 * This options applies to all families.
 *
 * @fontosdk importable
 */
export declare type CvkPadding = 'normal' | null;
/**
 * @remarks
 * The borders CVK option can be used to control the borders of a definition
 * table.
 *
 * This options applies to the {@link configureAsDefinitionsTableRow} family.
 *
 * @fontosdk importable
 */
export declare type CvkBorders = boolean;
/**
 * @remarks
 * The clickOperation CVK option can be used to control the operation which
 * should be ran when an author clicks on the node.
 *
 * # Applies to:
 *
 * - {@link configureAsObject}
 * - {@link configureAsObjectInFrame}
 * - {@link configureAsBreakElement}
 * - {@link configureAsInlineObject}
 * - {@link configureAsInlineObjectInFrame}
 * - {@link configureAsInclusion}
 * - {@link configureAsInclusionInFrame}
 *
 * @fontosdk importable
 */
export declare type CvkClickOperation = OperationName;
/**
 * @remarks
 * The createInnerJsonMl callback can be used to create the {@link JsonMl}
 * fragment when the node is rendered.
 *
 * ```
 * configureAsObject(sxModule, 'self::pdf-reference', 'PDF reference', {
 *     createInnerJsonMl: (sourceNode) => [
 *         'span',
 *         {
 *             class: 'custom-pdf-renderer-template',
 *         },
 *         'Click to view PDF'
 *     ]
 * })
 * ```
 *
 * @see {@link configureAsInlineObject}
 * @see {@link configureAsObject}
 *
 * @fontosdk importable
 *
 * @param sourceNode -
 * @param renderer   - The renderer provides ways to render other nodes in your
 * document inside of an object or widget.
 *
 * @returns It is advised not to use iframes inside views through
 * createInnerJsonMl as it can lead to some {@link
 * fonto-documentation/docs/upgrade/known-issues.xml#id-1ba35836-81b7-499b-e4ba-589c28f623c2
 * | known issues}
 */
export declare type CvkCreateInnerJsonMl = (sourceNode: NodeProxy, renderer: JsonMlRenderer) => JsonMl;
/**
 * @remarks
 * Options for families that support the createInnerJsonMl option.
 *
 * @fontosdk importable
 */
export declare type CreateInnerJsonMlFamilyOptions = {
    /**
     * @remarks
     * Callback to generate HTML for an object or anchor.
     *
     * The `createInnerJsonMl` callback is synchronous. Want to do something asynchronous? {@link
     * https://www.fontoxml.com/blog/fonto-why-how-how-do-i-do-async-things-in-a-template/ We have a blog
     * post explaining how that works}.
     *
     * @fontosdk
     */
    createInnerJsonMl: CvkCreateInnerJsonMl;
};
/**
 * @remarks
 * Options for families that support breaking lines with newline characters or
 * break elements.
 *
 * @fontosdk importable
 */
export declare type BreakableFamilyOptions = {
    /**
     * @remarks
     * Whether breaks can be represented by newline characters.
     *
     * @fontosdk
     */
    withNewlineBreakToken?: boolean;
    /**
     * @remarks
     * List of qualified names of elements that represent line breaks. These
     * should be configured using the {@link configureAsBreakElement} family.
     *
     * @fontosdk
     */
    breakElements?: string[];
};
/**
 * @remarks
 * The doubleClickOperation CVK option can be used to control the operation
 * which should be ran when an author double-clicks on the node. For example,
 * double-clicking an image could be used to access an operation to edit that
 * image.
 *
 * We recommend not to configure a double click operation on elements that will
 * contain text. Double clicking text is normally used to select a single word.
 *
 * Note that configuring both a normal {@link CvkClickOperation} and a double
 * click operation on the same node will cause the click operation to also be
 * executed in the context of a doubleclick
 *
 * # Applies to:
 *
 * - {@link configureAsBreakElement}
 * - {@link configureAsObject}
 * - {@link configureAsObjectInFrame}
 * - {@link configureAsInlineObject}
 * - {@link configureAsInlineObjectInFrame}
 * - {@link configureAsImage}
 * - {@link configureAsInlineImage}
 * - {@link configureAsImageInFrame}
 * - {@link configureAsInlineImageInFrame}
 * - {@link configureAsInclusion}
 * - {@link configureAsInclusionInFrame}
 * - {@link configureAsMathMlContainer}
 * - {@link configureAsInlineMathMlContainer}
 *
 * @fontosdk importable
 */
export declare type CvkDoubleClickOperation = OperationName;
/**
 * @remarks
 * Sets the name of the Component which serves as a popover. This popover will
 * be shown if the node is clicked on. Popovers can be used to show more
 * information on this node, such as the target of a reference if this node
 * represents a reference.
 *
 * This option applies to all families.
 *
 * @fontosdk importable
 */
export declare type CvkPopoverComponentName = string;
/**
 * @remarks
 * Sets data for the popover configured using popoverComponentName. The data to
 * set is specified by the configured popover component.
 *
 * If the "positionSpec" property is specified, that {@link FdsPositionSpec}
 * will be used instead of the default popover positionSpec.
 *
 * This option applies to all families.
 *
 * @fontosdk importable
 */
export declare type CvkPopoverData = {
    /**
     * @remarks
     * The position in which to render the popover component.
     *
     * @fontosdk
     */
    positionSpec?: FdsPositionSpec;
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
/**
 * @remarks
 * Widgets are interactive objects which are rendered inside the content view.
 * Widgets may have the form of buttons, labels, menus, etc. They can be used to
 * clarify something to an author, or to assist them otherwise.
 *
 * Widgets can be rendered in different positions, called Widget Areas. To place
 * a widget in one of these areas, define a {@link CvkWidgetSubArea}. By
 * referring to the same sub-area from different configuration rules, specific
 * widgets in an area can be overridden without affecting other widgets sharing
 * the same area.
 *
 * A WidgetSubArea can be set to null to disable any widgets configured for it.
 * If an area ends up not containing any widgets, no space will be reserved for
 * it.
 *
 * See {@link CvkWidgetSubAreaByName} for more details and examples.
 *
 * @fontosdk importable
 */
export declare type CvkWidget = (sourceNode: NodeProxy, renderer?: JsonMlRenderer) => JsonMl;
/**
 * @remarks
 * Defines a single widget sub-area. Should be part of the {@link
 * WidgetSubAreaByName} object passed to any of the widget area CVK properties.
 * See {@link CvkWidgetSubAreaByName} for details and examples.
 *
 * Note that the `priority` property here is not the same as the {@link
 * CvkPriority | priority} used as a top-level property in the {@link
 * CvkOptions} object. The `priority` used here controls the order in which this
 * sub-area appears relative to other sub-areas configured for the same area.
 * The {@link CvkOptions} `priority` controls which configuration applies when
 * multiple rules affect the same sub-area.
 *
 * @fontosdk importable
 */
export declare type CvkWidgetSubArea = {
    /**
     * @remarks
     * The widget(s) to display in this sub-area
     *
     * @fontosdk
     */
    widget: CvkWidget | CvkWidget[];
    /**
     * @remarks
     * The priority for this sub-area relative to any others for which the
     * configuration applies. Widgets rendered in order of decreasing priority.
     *
     * @fontosdk
     */
    priority: number;
};
/**
 * @remarks
 * {@link CvkWidget}s can be rendered in different positions, called Widget
 * Areas. To place a widget in one of these areas, define a {@link
 * CvkWidgetSubArea} for it. By referring to the same sub-area from different
 * configuration rules, specific widgets in an area can be overridden without
 * affecting other widgets sharing the same area.
 *
 * To define and assign widgets to one or more Widget sub-areas, set the CVK
 * property of the widget area to an object. Each property in this object
 * represents a widget sub-area identified by the name of the property. The
 * value of each can be a {@link CvkWidgetSubArea} object describing the
 * widget(s) to place and their priority. It can also be set to `null` to
 * disable the widget sub-area for nodes to which the configuration applies.
 *
 * If an area ends up not containing any widgets, no space will be reserved for
 * it.
 *
 * # Shorthand configuration syntax
 *
 * Older releases of Fonto Editor did not use the concept of sub-areas and
 * defined each widget area as accepting either an array of widgets or null. For
 * backwards compatibility as well as convenience, such configuration rules are
 * still accepted. Widgets defined this way are automatically mapped to the
 * sub-area "main" with priority 0, so configuration can be gradually updated to
 * the new syntax.
 *
 * # Example
 *
 * ```
 * // Add a markup label to any child of a <div>
 * configureProperties(sxModule, 'self::element()[parent::self::div]', {
 *     blockHeaderLeft: {
 *         markupLabel: {
 *             widget: createMarkupLabelWidget(),
 *             priority: 10
 *         }
 *     }
 * });
 *
 * // Add a custom widget on any element with a "role" attribute
 * configureProperties(sxModule, 'self::element()[@role]', {
 *     blockHeaderLeft: {
 *         roleEditWidget: {
 *             // Some kind of widget to edit the role attribute -
 *             // multiple widgets can be specified using an array if needed
 *             widget: createIconWidget('edit', {
 *                 clickOperation: 'my-contextual-edit-operation',
 *                 tooltipContent: 'Edit role'
 *             }),
 *             // Show this after the markup label if both apply
 *             priority: 0
 *         }
 *     }
 * });
 *
 * // Override both widgets for the <special> element
 * // (keeping any others that may be defined elsewhere)
 * configureProperties(sxModule, 'self::element()[@role]', {
 *     blockHeaderLeft: {
 *         // Use a label instead of the markup label
 *         markupLabel: {
 *             widget: createLabelQueryWidget('@label'),
 *             priority: 10
 *         },
 *         // Hide the role edit widget
 *         roleEditWidget: null
 *     }
 * });
 *
 * // The following two rules are equivalent - the array notation can be seen as
 * // syntactical sugar for the full version below. However, it is not possible
 * // to define widget sub-areas other than "main" using the shorthand syntax.
 * configureProperties(sxModule, 'self::figure', {
 *     blockHeaderLeft: [createMarkupLabelWidget()]
 * });
 *
 * configureProperties(sxModule, 'self::figure', {
 *     blockHeaderLeft: {
 *         main: {
 *             widget: [createMarkupLabelWidget()],
 *             priority: 0
 *         }
 *     }
 * });
 * ```
 *
 * Note that the `priority` property in a {@link CvkWidgetSubArea} is not the
 * same as the {@link CvkPriority | priority} used as a top-level property in
 * the {@link CvkOptions} object. The `priority` of a {@link CvkWidgetSubArea}
 * controls the order in which that sub-area appears relative to other sub-areas
 * configured for the same area. The {@link CvkOptions} `priority` controls
 * which configuration applies when multiple rules affect the same sub-area.
 *
 * Consider the following simplified example:
 *
 * ```
 * configureProperties(sxModule, 'self::p', {
 *     blockBefore: { subAreaA: { widget: X, priority: 2 } },
 *     priority: 100
 * });
 * configureProperties(sxModule, 'self::p', {
 *     blockBefore: {
 *         subAreaA: { widget: Y, priority: 1 },
 *         subAreaB: { widget: Z, priority: 3 }
 *     },
 *     priority: 10
 * });
 * ```
 *
 * The end result of this configuration is that widgets X and Z will be shown,
 * because the first configuration rule "wins" from the second for subAreaA due
 * to the rule priority. However, subAreaB only has a single rule affecting it,
 * so that one always applies.
 *
 * The widgets selected this way are then sorted by the priority set in their
 * sub-area configuration, resulting in Z (with sub-area priority 3) being shown
 * before X (with sub-area priority 2) in the `blockBefore` widget area.
 *
 * @fontosdk importable
 */
export declare type CvkWidgetSubAreaByName = {
    /**
     * @fontosdk
     */
    [name: string]: {
        /**
         * @fontosdk
         */
        widget: CvkWidget;
        /**
         * @fontosdk
         */
        priority: number;
    };
};
/**
 * Sets the background color of an element.
 *
 * @remarks
 * Available colors are:
 *
 * - red
 * - pink
 * - purple
 * - deep-purple
 * - indigo
 * - blue
 * - light-blue
 * - cyan
 * - teal
 * - green
 * - light-green
 * - lime
 * - yellow
 * - amber
 * - orange
 * - deep-orange
 * - brown
 * - grey
 * - blue-grey
 * - black
 * - white
 *
 * Inline frames are light grey by default; block frames are white with a light
 * grey border.
 *
 * # Applies to
 *
 * - {@link configureAsFrame}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsInlineFrame}
 *
 * @fontosdk importable
 */
export declare type CvkBackgroundColor = 'amber' | 'black' | 'blue-grey' | 'blue' | 'brown' | 'cyan' | 'deep-orange' | 'deep-purple' | 'green' | 'grey' | 'indigo' | 'light-blue' | 'light-green' | 'lime' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'white' | 'yellow';
/**
 * Sets the text in either subscript or superscript.
 *
 * Allowed values: `subscript`, `superscript` and `'normal'`.
 *
 * @remarks
 * # Applies to:
 *
 * - {@link configureAsBlock}
 * - {@link configureAsLine}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsTitleFrame}
 * - {@link configureAsGroupWithBlock}
 * - {@link configureAsGroupWithLine}
 * - {@link configureAsInlineFormatting}
 * - {@link configureAsInlineFrame}
 * - {@link configureAsInlineAnchorToStructureWithBlock}
 * - {@link configureAsInlineAnchorToStructureWithLine}
 * - {@link configureAsInlineAnchorToStructure}
 *
 * @fontosdk importable
 */
export declare type CvkBaseline = string;
/**
 * Defines the width of the block before widget area. This may be one of the
 * 'medium-narrow', 'medium-wide', 'wide', or 'extra-wide' strings.
 *
 * @remarks
 * # Applies to:
 *
 * - {@link configureAsBlock}
 * - {@link configureAsFrame}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsGroup}
 * - {@link configureAsGroupWithBlock}
 * - {@link configureAsGroupWithLine}
 * - {@link configureAsImage}
 * - {@link configureAsImageInFrame}
 * - {@link configureAsInclusion}
 * - {@link configureAsInclusionInFrame}
 * - {@link configureAsLine}
 * - {@link configureAsObject}
 * - {@link configureAsObjectInFrame}
 * - {@link configureAsOutOfOrderStructure}
 * - {@link configureAsSheetFrame}
 * - {@link configureAsStructure}
 * - {@link configureAsTitleFrame}
 * - {@link configureProperties}
 *
 * @fontosdk importable
 */
export declare type CvkBlockBeforeWidth = string;
/**
 * Defines the width of the block after widget area. This may be one of the
 * 'wide', or 'extra-wide' strings.
 *
 * @remarks
 * # Applies to:
 *
 * - {@link configureAsBlock}
 * - {@link configureAsFrame}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsGroup}
 * - {@link configureAsGroupWithBlock}
 * - {@link configureAsGroupWithLine}
 * - {@link configureAsImage}
 * - {@link configureAsImageInFrame}
 * - {@link configureAsInclusion}
 * - {@link configureAsInclusionInFrame}
 * - {@link configureAsLine}
 * - {@link configureAsObject}
 * - {@link configureAsObjectInFrame}
 * - {@link configureAsOutOfOrderStructure}
 * - {@link configureAsSheetFrame}
 * - {@link configureAsStructure}
 * - {@link configureAsTitleFrame}
 * - {@link configureProperties}
 *
 * @fontosdk importable
 */
export declare type CvkBlockAfterWidth = string;
/**
 * Changes the casing of the text to uppercase (`uppercase`), small capitals
 * (`smallcaps`) or none (`normal`).
 *
 * @remarks
 * # Applies to:
 *
 * - {@link configureAsBlock}
 * - {@link configureAsLine}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsTitleFrame}
 * - {@link configureAsGroupWithBlock}
 * - {@link configureAsGroupWithLine}
 * - {@link configureAsInlineFormatting}
 * - {@link configureAsInlineFrame}
 * - {@link configureAsInlineAnchorToStructureWithBlock}
 * - {@link configureAsInlineAnchorToStructureWithLine}
 * - {@link configureAsInlineAnchorToStructure}
 *
 * @fontosdk importable
 */
export declare type CvkCase = string;
/**
 * Adds a textual prefix or suffix to a text.
 *
 * @remarks
 * Configure a startDelimiter to let it precede the content of the element, or
 * an endDelimiter to succeed it. Both can be configured at the same time.
 *
 * A prominent use case for delimiters is wrapping text in quotation marks, but
 * they are also suitable for typographic conventions (e.g. trademarks) and
 * units of measure (e.g. temperature scales).
 *
 * There’s no spacing between the element’s content and the delimiters. The
 * delimiters inherits the typographic appearance (bold, italic, etc.) from the
 * element’s configuration.
 *
 * There’s no need to escape the delimiter string; including the Unicode
 * character(s) works just fine.
 *
 * # Applies to:
 *
 * - {@link configureAsBlock}
 * - {@link configureAsLine}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsTitleFrame}
 * - {@link configureAsGroupWithBlock}
 * - {@link configureAsGroupWithLine}
 * - {@link configureAsInlineFormatting}
 * - {@link configureAsInlineFrame}
 * - {@link configureAsInlineAnchorToStructureWithBlock}
 * - {@link configureAsInlineAnchorToStructureWithLine}
 * - {@link configureAsInlineAnchorToStructure}
 *
 * @fontosdk importable
 */
export declare type CvkDelimiter = string;
/**
 * Defines how the grouping character of an element is expressed.
 *
 * @remarks
 * There are various ways to indicate a group being a group. One is by
 * displaying its children closely together, e.g. in a list or verse.
 *
 * The allowed values are `'compact'` and `'context'`. The default value is
 * `'context'`.
 *
 * # Applies to:
 *
 * - {@link configureAsFrame}
 * - {@link configureAsGroup}
 * - {@link configureAsGroupWithBlock}
 * - {@link configureAsGroupWithLine}
 *
 * @fontosdk importable
 */
export declare type CvkExpression = string;
/**
 * Sets the font size of a title.
 *
 * @remarks
 * Allowed values:
 *
 * - collection-title
 * - document-title
 * - section-title
 * - figure-title
 * - normal.
 *
 * The font sizes of these levels increase through the golden ratio to 2em for
 * collection title.
 *
 * # Applies to:
 *
 * - {@link configureAsTitleFrame}
 *
 * @fontosdk importable
 */
export declare type CvkFontVariation = string;
/**
 * Sets the text in a fixed-width font.
 *
 * @remarks
 * Useful for describing phrases or blocks of programming code.
 *
 * @fontosdk importable
 */
export declare type CvkIsMonospaced = boolean;
/**
 * Displays a line through the text, as if the text was struck out.
 *
 * @remarks
 * Available line-through styles: `'single'` and `'none'`.
 *
 * Note that setting the lineThroughStyle to `'none'` may still cause the
 * element to styles with an line-through if an ancestor defines one.
 *
 * # Applies to:
 *
 * - All inline families
 *
 * @fontosdk importable
 */
export declare type CvkLineThroughStyle = 'none' | 'single';
/**
 * Displays a line over the text.
 *
 * @remarks
 * Available overline styles: `'single'`, `'none'`.
 *
 * Note that setting the underlineStyle to `'none'` may still cause the element
 * to be styled with an underline if an ancestor defines one.
 *
 * # Applies to:
 *
 * - All inline families
 *
 * @fontosdk importable
 */
export declare type CvkOverlineStyle = 'none' | 'single';
/**
 * The fontStack CVK option may be used to determine the font stack to use for
 * rendering the element's contents.
 *
 * @remarks
 * Available font stacks are "content" and "monospaced-content". The "interface"
 * font stack should not be used for editable content. Additional font stacks
 * may be defined using the {@link registerFontStack} function. The default
 * value is "content".
 *
 * # Applies to:
 *
 * - All families
 *
 * @fontosdk importable
 */
export declare type CvkFontStack = string;
/**
 * The outputClass CVK option may be used to set an extra `cv-output-class`
 * attribute on the rendered HTML element.
 *
 * @remarks
 *
 * Using any type of CSS override may break with existing styles, and
 * accessibility cannot be guaranteed by Fonto. Changes to Fonto’s inner DOM are
 * not part of the release notes, so take care to retest your customizations on
 * every upgrade and refer to
 *  {@link fonto-documentation/docs/get-started/core-user-experience-values.xml | Fonto's core user experience values}.
 *
 * # Applies to:
 *
 * - All families
 *
 * @fontosdk importable
 */
export declare type CvkOutputClass = string;
/**
 * The outputClassQuery CVK option may be used to set an extra `cv-output-class`
 * attribute on the rendered HTML element using an XPath query.
 *
 * @remarks
 *
 * Using any type of CSS override may break with existing styles, and
 * accessibility cannot be guaranteed by Fonto. Changes to Fonto’s inner DOM are
 * not part of the release notes, so take care to retest your customizations on
 * every upgrade and refer to
 *  {@link fonto-documentation/docs/get-started/core-user-experience-values.xml | Fonto's core user experience values}.
 *
 * If both {@link CvkOutputClass | outputClass} and outputClassQuery are
 * defined, then outputClassQuery will have priority.
 *
 * @example
 *
 * ```javascript
 * configureAsFrame(sxModule, xq`self::note`, 'note', {
 *     outputClassQuery: xq`concat('note-', string(@type))`
 * });
 * ```
 *
 * # Applies to:
 *
 * - All families
 *
 * @fontosdk importable
 */
export declare type CvkOutputClassQuery = XPathQuery | XQExpression;
/**
 * @remarks
 *
 * This will only be rendered if a matching element is rendered as a sheetframe.
 *
 * This option allows you to use a registered sheet frame header React
 * component. This can be set to "DefaultSheetFrameHeader" to use a default
 * sheet frame header or to any name under which you've registered a custom
 * sheet frame header component.
 *
 * Note: this feature is currently only designed for and supported with editors
 * that use multiple document(-file)s. Read more about what sheet frame headers
 * are, how they work and how to create a custom one in the guide
 * {@link fonto-documentation/docs/configure/sheet-frame-headers.xml}.
 *
 * @see {@link configureAsSheetFrame}
 * @see {@link uiManager}
 *
 * @fontosdk importable
 */
export declare type CvkSheetFrameHeaderComponentName = string | null;
/**
 * The showWhen CVK option may be used to control when the background and
 * borders for an element should be visible.
 *
 * @remarks
 * Available showWhen values are: `has-focus`, `always` and
 * `ancestor-has-focus`.
 *
 * # Applies to:
 *
 * - All families except: {@link configureAsSheetFrame}.
 *
 * @fontosdk importable
 */
export declare type CvkShowWhen = 'always' | 'ancestor-has-focus' | 'has-focus';
/**
 * The slant CVK option sets the text in italic, roman.
 *
 * @remarks
 * For all types of content that are usually set in italic type, like titles in
 * bibliographic citations, or quotations.
 *
 * Allowed values: `'italic'`, `'roman'`.
 *
 * # Applies to:
 *
 * - {@link configureAsFrame}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsSheetFrame}
 * - {@link configureAsTitleFrame}
 * - {@link configureAsDefinitionsTableRow}
 *
 * @fontosdk importable
 */
export declare type CvkSlant = 'italic' | 'roman';
/**
 * The statusQuery CVK property determines a status for the node.
 *
 * @remarks
 * An XPath query that determines which status component should be shown for a
 * node by referencing the 'id' of the registered status. This status component
 * is primarily visualized in the {@link
 * fonto-documentation/docs/add-ons/fontoxml-structure-view.xml | outline view}.
 *
 * See {@link registerNodeStatus} for a detailed example on how to use these
 * APIs together.
 *
 * Note: when writing any XPath query, take the performance of your query into
 * consideration. There are (usually) multiple ways of expressing the same
 * thing, but with significant differences in (runtime query execution)
 * performance.
 *
 * For example:
 *
 * ```javascript
 * configureProperties(sxModule, 'self::topic[title="review"]', {
 *     statusQuery: '"review"'
 * });
 * ```
 *
 * versus
 *
 * ```javascript
 * configureProperties(sxModule, 'self::topic', {
 *     statusQuery: 'if (title eq "review") then "review" else ()'
 * });
 * ```
 *
 * Using separate selectors like the former for each status leads to a large
 * number of selectors that need to be evaluated for each item in the outline in
 * order to determine the status query. It is more efficient to use fewer
 * selectors and a more explicit query such as the latter example. This is
 * especially true when buckets can’t be used to optimize query evaluation. For
 * more details about these performance concerns, check out this blog post
 * written by our XPath (engine) developer, paying special attention to the
 * "Buckets" section: {@link
 * https://www.fontoxml.com/blog/make-your-editor-fast-optimize-your-xpaths/}.
 *
 * This query can also return multiple strings. For example:
 *
 * ```javascript
 * configureProperties(sxModule, 'self::topic', {
 *     statusQuery: '(if (title eq "review") then "review" else (), "status-that-is-always-there")'
 * });
 * ```
 *
 * # Applies to:
 *
 * - {@link configureProperties}
 *
 * @fontosdk importable
 */
export declare type CvkStatusQuery = XPathQuery | XQExpression;
/**
 * The textAlign CVK option sets the text alignment
 *
 * @remarks
 * Available values are:
 *
 * - center
 * - left
 * - right
 *
 * Text alignment is left by default.
 *
 * # Applies to
 *
 * - {@link configureAsFrame}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsBlock}
 * - {@link configureAsLine}
 * - {@link configureAsGroupWithBlock}
 * - {@link configureAsGroupWithLine}
 * - {@link configureAsObject}
 * - {@link configureAsSheetFrame}
 * - {@link configureAsTitleFrame}
 * - {@link configureAsStructure}
 *
 * @fontosdk importable
 */
export declare type CvkTextAlign = 'center' | 'left' | 'right';
/**
 * @remarks
 * The tooltip CVK option may be used to set the tooltip of the object.
 *
 * This option applies to all families.
 *
 * @fontosdk importable
 */
export declare type CvkTooltip = string;
/**
 * The tooltipQuery CVK option may be used to set the tooltip of the object
 * using an XPath query.
 *
 * @remarks
 * If both {@link CvkTooltip | tooltip} and tooltipQuery are defined, then
 * tooltipQuery will have priority.
 *
 * This option applies to all families.
 *
 * @fontosdk importable
 */
export declare type CvkTooltipQuery = XPathQuery | XQExpression;
/**
 * The underlineStyle CVK option determines how text is underlined.
 *
 * @remarks
 * Available underline styles: `'single'`, `'dotted'`, '`thick'`, `'double'`,
 * `'triple'`, `'none'`.
 *
 * Note that setting the overlineStyle to `'none'` may still cause the element
 * to be styled with an overline if an ancestor defines one.
 *
 * This option applies to all families.
 *
 * @fontosdk importable
 */
export declare type CvkUnderlineStyle = 'dotted' | 'double' | 'none' | 'single' | 'thick' | 'triple';
/**
 * The weight CVK option sets the text in bold or normal type.
 *
 * @remarks
 * Allowed values: `'bold'` and `'normal'`.
 *
 * # Applies to:
 *
 * - {@link configureAsBlock}
 * - {@link configureAsLine}
 * - {@link configureAsFrameWithBlock}
 * - {@link configureAsFrameWithBreakableBlock}
 * - {@link configureAsTitleFrame}
 * - {@link configureAsGroupWithBlock}
 * - {@link configureAsGroupWithLine}
 * - {@link configureAsInlineFormatting}
 * - {@link configureAsInlineFrame}
 * - {@link configureAsInlineAnchorToStructureWithBlock}
 * - {@link configureAsInlineAnchorToStructureWithLine}
 * - {@link configureAsInlineAnchorToStructure}
 *
 * @fontosdk importable
 */
export declare type CvkWeight = string;
/**
 * @remarks
 * The whitespace CVK option overrides whitespace handling for the element.
 * Allowed values are `'auto'`, `'normalize'` and `'preserve'`.
 *
 * In many use cases of XML, whitespace at the start or end of elements and
 * sequences of multiple consecutive whitespace characters may not be preserved.
 * This includes when the document is converted to and rendered as HTML, or when
 * "pretty print"-type formatting is applied or removed in a source-level XML
 * editor.
 *
 * By default, Fonto uses the schema to determine whether whitespace inserted into
 * the document should be normalized or preserved. If the schema does not specify
 * otherwise, Fonto defaults to normalizing whitespace. Schema's can specify that
 * whitespace should be preserved by defining a default or fixed value for the
 * `xml:space` attribute, or by using the `whiteSpace` facet in an element's
 * simpleType. Please note that, in accordance with the XML Schema specification,
 * the whiteSpace facet defaults to "preserve" for the xs:string simple type.
 *
 * As not every schema includes this information, this property allows manually
 * specifying the whitespace behavior for specific nodes. A value of `'normalize'`
 * forces whitespace normalization, while `'preserve'` will keep all whitespace
 * untouched.
 *
 * This value automatically applies to descendants, unless those specify a
 * different value in their schema or configuration.
 *
 * Default value is 'auto'. For families that support `withNewlineBreakToken`,
 * `whitespace` is automatically set to 'preserve' if `withNewlineBreakToken` is
 * true.
 *
 * @fontosdk importable
 */
export declare type CvkWhitespace = 'auto' | 'normalize' | 'preserve';
/**
 * The `hierarchyChildNodesQuery` defines the shape of the documents
 * hierarchy.
 *
 * @remarks
 * This query is executed for each node in the hierarchy and is expected to
 * return a sequence of nodes representing the source nodes of the next
 * level.
 *
 * The process to build the hierarchy starts by loading the root level
 * documents (as specified in `scope.documentIds`), and then checking if a
 * `hierarchyContentQuery` has been defined for their document nodes. If
 * this is the case, those document nodes become the source nodes of
 * corresponding root-level hierarchy nodes. Otherwise, the
 * `hierarchyChildNodesQuery`  executed from these document nodes determines
 * the root-level hierarchy nodes. All hierarchy nodes contributed this way
 * by each of the top-level documents are concatenated in the order defined
 * by `scope.documentIds`.
 *
 * Subsequent levels are created recursively for each hierarchy node, by
 * running the `hierarchyChildNodesQuery` starting from that hierarchy
 * node's source node and using the result to create that hierarchy node’s
 * children. Each source node returned by the query corresponds to one
 * hierarchy node being created for that source node at that level.
 *
 * Defaults to null for all nodes except document nodes, which is equivalent
 * to the empty sequence in XPath and results in the hierarchy node not
 * having any children. For document nodes this defaults to a query
 * returning the document element.
 *
 * Whenever this query targets a different document, prefer targeting its
 * document element over its document node, e.g., using a query such as
 * `fonto:document(@href)/*`. That way, the hierarchy is always built in a
 * way that is consistent with the defaults, and the `sourceNodeId` for any
 * operations triggered from the Outline will consistently point to
 * elements.
 *
 * @fontosdk importable
 *
 * @see {@link CvkHierarchyContentQuery}
 * @see {@link fonto:document}
 */
export declare type CvkHierarchyChildNodesQuery = XQExpression | null;
/**
 * The `hierarchyContentQuery` defines the content for each hierarchy node.
 *
 * @remarks
 * This query is executed from each hierarchy node’s source node. It is
 * expected to return a single node representing the traversal root node for
 * the hierarchy node. This is the node from which the view corresponding to
 * the hierarchy node starts rendering. It should usually be an element
 * configured using {@link configureAsSheetFrame}.
 *
 * Defaults to `.` (meaning the node itself) for all nodes except document
 * nodes, where it defaults to `null` instead.
 *
 * This query may be set to null only at the root level (i.e., document
 * node) for top-level documents - it must be configured to an {@link
 * XQExpression} for any node returned by a `hierarchyChildNodesQuery`.
 *
 * Whenever this query targets a different document, prefer targeting its
 * document element over its document node, e.g., using a query such as
 * `fonto:document(@href)/*`. That way, the hierarchy is always built in a
 * way that is consistent with the defaults, and the `contextNodeId` for any
 * operations triggered from the Outline will consistently point to
 * elements.
 *
 * In particular, avoid situations where some parts of the hierarchy point
 * at document nodes and others at document elements, as any document
 * element directly referenced by the hierarchy will *not* be rendered as a
 * child of its document node parent.
 *
 * @fontosdk importable
 *
 * @see {@link CvkHierarchyChildNodesQuery}
 * @see {@link fonto:document}
 */
export declare type CvkHierarchyContentQuery = XQExpression | null;
/**
 * Sets the (base) direction of the content.
 *
 * If undefined, direction is inherited from the closest ancestor node (in the
 * source document) that does define one, or otherwise defaults to `'ltr'`.
 *
 *
 * @see {@link CvkBidi}
 *
 * @fontosdk importable
 */
export declare type CvkDirection = 'ltr' | 'rtl' | undefined;
/**
 * Sets the bidi behavior of the content, controlling how the Unicode
 * bidirectional algorithm applies bidirectional layout to it in relation to its
 * surroundings.
 *
 * If undefined, bidi behavior is determined automatically. That is, nodes with
 * an explicit direction set behave as `'isolate'`, all others as `'normal'`.
 *
 * Unlike direction, the bidi value is not inherited from ancestors.
 *
 * @see {@link CvkDirection}
 *
 * @fontosdk importable
 */
export declare type CvkBidi = 'isolate' | 'normal' | 'override' | undefined;
/**
 * Additional priority of an XPath selector used to configure a family or CVK
 * options.
 *
 * @remarks
 * The priority CVK option may be used in the family configuration functions to
 * influence which configuration will be resolved if multiple configurations
 * collide.
 *
 * A high priority makes a selector prioritized over selectors with low ones.
 *
 * By default, the resolving for a configuration option compares the specificity
 * of a number of XPath expressions. This causes specific selectors to override
 * configuration for less specific selectors.
 *
 * The priority can be used to influence this further. It can set to a value
 * smaller than -1 or larger than 1 in order to manually specify the
 * configuration rule's priority relative to other configuration. If priority is
 * omitted, the specificity of the selector continues to be used. The range of
 * priorities between -1 and 1 is reserved for future changes in the
 * specificity-based ordering algorithm.
 *
 * @fontosdk importable
 */
export declare type CvkPriority = number;
/**
 * @remarks
 * All available visualization and behavioural options of the CVK families. Not
 * all options apply to all CVK families. Please refer to the documentation
 * pages of each CVK family to see which options apply.
 *
 * These options can be either be configured using {@link configureProperties}
 * or as a convenience from any of the configureAs* family functions.
 *
 * If a property is not provided, then the value from a less specific selector
 * is used.
 *
 * @fontosdk importable
 *
 * @category CVK families
 */
export declare type CvkOptions = {
    /**
     * @remarks
     * Defines the defaultTextContainer of a node.
     *
     * @fontosdk
     */
    defaultTextContainer?: DefaultTextContainerConfiguration | string | null | undefined;
    /**
     * @remarks
     * Set to true to disallow any cursor positions inside of this element. When
     * undefined (the default), only cursor positions next to the
     * `defaultTextContainer` are ignored. Setting this to false also allows those
     * positions. Cursor positions where text can never be inserted (ignoring read-only
     * configuration and state) are always ignored.
     *
     * @fontosdk
     */
    isIgnoredForNavigation?: boolean | undefined;
    /**
     * @remarks
     * May be used to override configuration using a less specific selector.
     *
     * @fontosdk
     */
    priority?: CvkPriority;
    /**
     * @remarks
     * The human friendly name of nodes matching the configured selector.
     *
     * Pass an XQExpression if the markuplabel should be dynamic. The passed
     * expression will be evaluated with the context item set to the node it is
     * generating a markuplabel for.
     *
     * @fontosdk
     */
    markupLabel?: XQExpression | string;
    /**
     * A query resolving to a string title representing this selector.
     *
     * @remarks
     * This property is shared between the outline and the content view, so
     * setting it using {@link configureStructureViewItemProperties} or using
     * {@link configureProperties} has the same effect.
     *
     * If this query needs to collect text from one or more nodes, then it is
     * recommended to use {@link
     * docs/editor/api/xpath/fontocurated-text-in-node.xml |
     * curated-text-in-node} or {@link
     * docs/editor/api/xpath/fontocurated-text-in-range.xml |
     * curated-text-in-range}, as these functions take configuration into
     * account.
     *
     * @fontosdk
     */
    titleQuery?: XPathQuery | XQExpression;
    /**
     * A query resolving to a string representing the direction of the title
     * representing this item.
     *
     * @remarks
     * This property is shared between the outline and the content view, so
     * setting it using {@link configureStructureViewItemProperties} or using
     * {@link configureProperties} has the same effect.
     *
     * The query should either return "ltr", "rtl", or nothing which defaults to
     * the result of `fonto:direction(.)`.
     *
     * @fontosdk
     */
    titleDirectionQuery?: XQExpression;
    /**
     * @remarks
     * The text that should be shown as a placeholder for the element's content
     * if the element is empty.
     *
     * Defaults to null to not insert any placeholder.
     *
     * @fontosdk
     */
    emptyElementPlaceholderText?: string | null;
    /**
     * @remarks
     * The contextual operations for the node matching the selector. The value
     * of this option can either be an array of contextual operations or an
     * object representing the sets of contextual operations. The object is used
     * to configure contextual operations orthogonally.
     *
     * Refer to our {@link fonto-documentation/docs/configure/context-menu.xml | guidelines on how to configure context menus}
     * to learn how to best use this configuration option.
     *
     * Refer to the API docs for {@link ContextualOperation},
     * {@link ContextualOperationMenuGroup},
     * {@link ContextualOperationMenuItemWithDrop}, and
     * {@link ContextualOperationSetByName} for more information on which
     * properties are available on each type.
     *
     * Contextual oprations configured as an array will be put in a set called
     * "main", which can be overridden by other configuration.
     *
     * @fontosdk
     */
    contextualOperations?: (ContextualOperation | ContextualOperationMenuGroup | ContextualOperationMenuItemWithDrop)[] | ContextualOperationSetByName;
    /**
     * @remarks
     * A selector matching nodes which should be navigated to when using the tab key.
     *
     * @fontosdk
     */
    tabNavigationItemSelector?: XPathTest | XQExpression;
    /**
     * @remarks
     * A selector matching nodes with which this node may be merged. This only has
     * effect if the node may be automatically merged by its family configuration, like
     * {@link configureAsInlineFormatting}. This may be used to prevent elements with
     * different attributes to be merged. This impacts both normalization and merging
     * with backspace.
     *
     * @fontosdk
     */
    allowMergingWith?: XPathTest | XQExpression;
    /**
     * @remarks
     * A selector matching nodes inside which this node may be collapsed. This may be
     * used to prevent formatting elements from being nested inside equivalent
     * elements.
     *
     * @fontosdk
     */
    allowMergingWithAncestor?: XPathTest | XQExpression;
    /**
     * @remarks
     * Overrides the white space behavior of a node.
     *
     * @fontosdk
     */
    whitespace?: CvkWhitespace;
    /**
     * @remarks
     * Whether this node should automatically be removed if it is empty.
     *
     * @fontosdk
     */
    isAutoremovableIfEmpty?: boolean;
    /**
     * @remarks
     * Whether this node has autocapitalization enabled. This setting automatically
     * applies to any descendants that do not define a value for this property. See the
     * example in {@link configureAsFrameWithBreakableBlock}. This property is
     * undefined by default, meaning autocapitalization will be enabled in an element
     * if no ancestors define it.
     *
     * @fontosdk
     */
    allowAutocapitalization?: boolean;
    /**
     * @remarks
     * Defines the availability of expansion of a table.
     *
     * @fontosdk
     */
    allowExpansionInContentView?: CvkAllowExpansionInContentView;
    /**
     * @remarks
     * Whether to automatically include all descendants on the clipboard if part of the
     * element is copied.
     *
     * @fontosdk
     */
    addDescendantsOnCopy?: CvkAddDescendantsOnCopy;
    /**
     * @remarks
     * Whether to automatically include the parent on the clipboard if the element (or
     * part of it) is copied.
     *
     * @fontosdk
     */
    addParentOnCopy?: CvkAddParentOnCopy;
    /**
     * @remarks
     * Defines the backgroundColor visualization of a node.
     *
     * @fontosdk
     */
    backgroundColor?: CvkBackgroundColor;
    /**
     * @remarks
     * Defines the baseline visualization of a node.
     *
     * @fontosdk
     */
    baseline?: CvkBaseline;
    /**
     * @remarks
     * Defines the borders visualization of a node.
     *
     * @fontosdk
     */
    borders?: CvkBorders;
    /**
     * @remarks
     * Defines the case visualization of a node.
     *
     * @fontosdk
     */
    case?: CvkCase;
    /**
     * @remarks
     * Defines the clickOperation of a node.
     *
     * The `contextNodeId` property is set on the {@link OperationStepData}
     * to the `nodeId` of the clicked node.
     *
     * @fontosdk
     */
    clickOperation?: CvkClickOperation;
    /**
     * @remarks
     * Defines the doubleClickOperation of a node.
     *
     * The `contextNodeId` property is set on the {@link OperationStepData}
     * to the `nodeId` of the clicked node.
     *
     * @fontosdk
     */
    doubleClickOperation?: CvkDoubleClickOperation;
    /**
     * @remarks
     * Defines the expression visualization of a node.
     *
     * @fontosdk
     */
    expression?: CvkExpression;
    /**
     * @remarks
     * Defines the delimiter visualization of a node.
     *
     * @fontosdk
     */
    delimiters?: {
        /**
         * @fontosdk
         */
        startDelimiter: CvkDelimiter;
        /**
         * @fontosdk
         */
        endDelimiter: CvkDelimiter;
    };
    /**
     * @remarks
     * Defines the font stack to use for the node.
     *
     * @fontosdk
     */
    fontStack?: CvkFontStack;
    /**
     * @remarks
     * Defines the font variation for this node.
     *
     * @fontosdk
     */
    fontVariation?: CvkFontVariation;
    /**
     * @remarks
     * Defines the outputClass visualization of a node.
     *
     * @fontosdk
     */
    outputClass?: CvkOutputClass;
    /**
     * @remarks
     * Defines the outputClass visualization of a node using a XPath query.
     *
     * @fontosdk
     */
    outputClassQuery?: CvkOutputClassQuery;
    /**
     * @remarks
     * Defines the isMonospaced visualization of a node.
     *
     * @fontosdk
     */
    isMonospaced?: CvkIsMonospaced;
    /**
     * @remarks
     * Defines the lineThroughStyle visualization of a node.
     *
     * @fontosdk
     */
    lineThroughStyle?: CvkLineThroughStyle;
    /**
     * @remarks
     * Defines the overlineStyle visualization of a node.
     *
     * @fontosdk
     */
    overlineStyle?: CvkOverlineStyle;
    /**
     * @remarks
     * The name of the component to use as a sheet frame header.
     *
     * @fontosdk
     */
    sheetFrameHeaderComponentName?: CvkSheetFrameHeaderComponentName;
    /**
     * @remarks
     * Defines the showWhen visualization of a node.
     *
     * @fontosdk
     */
    showWhen?: CvkShowWhen;
    /**
     * @remarks
     * Defines the slant visualization of a node.
     *
     * @fontosdk
     */
    slant?: CvkSlant;
    /**
     * @remarks
     * Defines the status for a node.
     *
     * @fontosdk
     */
    statusQuery?: CvkStatusQuery;
    /**
     * @remarks
     * Defines the underlineStyle visualization of a node.
     *
     * @fontosdk
     */
    underlineStyle?: CvkUnderlineStyle;
    /**
     * @remarks
     * Defines the weight visualization of a node.
     *
     * @fontosdk
     */
    weight?: CvkWeight;
    /**
     * @remarks
     * Defines the tooltip this node should have.
     *
     * @fontosdk
     */
    tooltip?: CvkTooltip;
    /**
     * @remarks
     * Defines the tooltip this node should have using a XPath query.
     *
     * @fontosdk
     */
    tooltipQuery?: CvkTooltipQuery;
    /**
     * @remarks
     * Defines the text align of a node.
     *
     * @fontosdk
     */
    textAlign?: CvkTextAlign;
    /**
     * @remarks
     * Defines the padding visualization of a node.
     *
     * @fontosdk
     */
    padding?: CvkPadding;
    /**
     * @remarks
     * Defines the name of the popover component for this node.
     *
     * @fontosdk
     */
    popoverComponentName?: CvkPopoverComponentName;
    /**
     * @remarks
     * Defines the data required by the popover component.
     *
     * @fontosdk
     */
    popoverData?: CvkPopoverData;
    /**
     * @remarks
     * Defines the startDelimiter visualization of a node. Is an alias for only
     * providing the start of the delimiters option.
     *
     * @fontosdk
     */
    startDelimiter?: CvkDelimiter;
    /**
     * @remarks
     * Defines the endDelimiter visualization of a node. Is an alias for only providing
     * the end of the delimiters option.
     *
     * @fontosdk
     */
    endDelimiter?: CvkDelimiter;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    blockAfter?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the width of the block after widget area. This may be one of the 'wide',
     * or 'extra-wide' strings.
     *
     * @fontosdk
     */
    blockAfterWidth?: CvkBlockAfterWidth;
    /**
     * @remarks
     * Defines the contents of this widget area. This is deprecated and will be removed
     * in the 7.16 release of the editor.
     *
     * @fontosdk
     */
    blockBanner?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    blockBefore?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the width of the block before widget area. This may be one of the
     * 'medium-narrow', 'medium-wide', 'wide', or 'extra-wide' strings.
     *
     * @fontosdk
     */
    blockBeforeWidth?: CvkBlockBeforeWidth;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    blockFooter?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    blockHeaderLeft?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    blockHeaderRight?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    blockOutsideAfter?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    blockOutsideBefore?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    inlineAfter?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Defines the contents of this widget area.
     *
     * @fontosdk
     */
    inlineBefore?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Used to add one or multiple widgets before each. column. The context node for
     * these widgets will be either the column specification element, or if that
     * doesn't exist, the first cell of that column. {@link
     * fonto-documentation/docs/generated-content/editor-api/index.xml#id-cd5577eb-9790-92d6-e3ac-8d1554fe6b12
     * | All widgets} are supported.
     *
     * @fontosdk
     */
    columnBefore?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * Used To add a single icon widget before each row using {@link createIconWidget}.
     * Any widget can be added but only icon widget is supported. See {@link
     * configureAsTableElements} for an example.
     *
     * @fontosdk
     */
    rowBefore?: CvkWidget[] | CvkWidgetSubAreaByName | null;
    /**
     * @remarks
     * To add insertion buttons which insert a column or a row to a specific place,
     * default false.
     *
     * @fontosdk
     */
    showInsertionWidget?: boolean;
    /**
     * @remarks
     * To add selection bars which select columns and rows, and provide operations
     * popover. Beside that, the selection widgets have numbers and letter to let
     * users count rows and columns. Default false.
     *
     * @fontosdk
     */
    showSelectionWidget?: boolean;
    /**
     * @remarks
     * The showTableWidgetsWhen option may be used to control when the table widgets
     * should be visible. This should be set by using table defining node. This
     * affects the {@link showInsertionWidget}, {@link showSelectionWidget},
     * {@link columnBefore}, {@link rowBefore} and cell widgets. Possible values are:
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
    /**
     * @remarks
     * Only applies to a small amount of families
     *
     * @fontosdk
     */
    isRemovableIfEmpty?: boolean;
    /**
     * @remarks
     * The `hierarchyChildNodesQuery` defines the shape of the documents
     * hierarchy.
     *
     * @fontosdk
     */
    hierarchyChildNodesQuery?: CvkHierarchyChildNodesQuery;
    /**
     * @remarks
     * The `hierarchyContentQuery` defines the content for each hierarchy node.
     *
     * @fontosdk
     */
    hierarchyContentQuery?: CvkHierarchyContentQuery;
    /**
     * @remarks
     * The direction of the content
     *
     * @fontosdk
     */
    direction?: CvkDirection;
    /**
     * @remarks
     * The bidi behavior of the content
     *
     * @fontosdk
     */
    bidi?: CvkBidi;
    /**
     * @remarks
     * Determines the action that will be linked to the placeholder's
     * call to action element.
     *
     * The `contextNodeId` property is set on the {@link OperationStepData}
     * to the `nodeId` of the placeholder node.
     *
     * @fontosdk
     */
    actionOperationName?: OperationName;
    /**
     * @remarks
     * Determines a placeholder's description.
     *
     * Pass an XQExpression if the description should be dynamic. The passed
     * expression will be evaluated with the context item set to the placeholder
     * it is generating a description for.
     *
     * Add a description only when a placeholder requires further clarification
     * on its planned content. Descriptions should not be confused with instructions
     * as they act as statements that better define the content that will be inserted.
     *
     * If not defined, no description will appear in the placeholder.
     *
     * @fontosdk
     */
    description?: XQExpression | string;
    /**
     * @remarks
     * Determines a placeholder's heading.
     *
     * Pass an XQExpression if the heading should be dynamic. The passed
     * expression will be evaluated with the context item set to the placeholder
     * it is generating a heading for.
     *
     * Write clear, relevant and short headings. They should be unique as they
     * help users recognize the type of content to be expected.
     *
     * If not defined, the configured {@link markupLabel} will be used instead.
     *
     * @fontosdk
     */
    heading?: XQExpression | string;
    /**
     * @remarks
     * Determines a placeholder's icon.
     *
     * Pass an XQExpression if the icon should be dynamic. The passed expression
     * will be evaluated with the context item set to the placeholder it is
     * generating an icon for.
     *
     * Use an identifying and relevant icon that helps in recognizing the type
     * of content to be expected. Avoid using the same icon configured for
     * another placeholder.
     *
     * If not defined, no icon will appear in the placeholder.
     *
     * @fontosdk
     */
    icon?: XQExpression | string;
    /**
     * @remarks
     * The `isContextMenuScopeBoundary` configuration option marks elements after
     * which the context menu should stop rendering contextual operations.
     * Contextual operations for the element configured as scope boundary are
     * included. Contextual operations of ancestors beyond the eelement
     * configured as scope boundary are not included in the context menu.
     *
     * Refer to our {@link fonto-documentation/docs/configure/context-menu.xml | guidelines on how to configure context menus}
     * to learn how to best use this configuration option.
     *
     * Defaults to true for {@link configureAsInlineAnchorToFrame},
     * {@link configureAsInlineAnchorToStructure},
     * {@link configureAsInlineAnchorToStructureWithBlock},
     * {@link configureAsInlineAnchorToStructureWithLine}, the list element
     * configured with {@link configureAsListElements}, and the table or table
     * figure element configured with {@link configureAsTableElements}.
     *
     * Defaults to false for all other families.
     *
     * @fontosdk
     */
    isContextMenuScopeBoundary?: boolean;
    /**
     * @summary
     * The style of quotes to use in this element
     *
     * @remarks
     *
     * This configuration option defines which quotation styles should be used in this element (and
     * its descendants).
     *
     * This can be used to insert special localized quotes, like «these» in French or „these” in
     * some Dutch and “these” in English.
     *
     * If an author inserts an apostrophe or quotation mark (the "'" and '"' characters) the editor
     * will look upwards in the XML tree for nodes with this CVK property configured. If it finds
     * one, it will determine in the text whether an opening or a closing character should be
     * inserted, and whether it's a double or single one. If the author for example inserts a
     * QUOTATION MARK (") just after a SPACE ( ) and there is configuration in the ancestry that
     * defines a double quote start to be a LEFT DOUBLE QUOTATION MARK (“), the editor will insert
     * that.
     *
     * If the author inserts an APOSTROPHE (') it will instead insert a single version of that
     * character (‹these› or ‘these’ for example). It does that by looking at the characters in
     * front of the inserted characters.
     *
     * If no ancestor defaines a quote style, the editor inserts the characters like they are typed
     * on the keyboard.
     *
     * @example
     * ```ts
     * import configureProperties from 'fontoxml-families/src/configureProperties';
     * import type { SxModule } from 'fontoxml-modular-schema-experience/src/types';
     * import xq from 'fontoxml-selectors/src/xq';
     *
     * export default function configureSxModule (sxModule: SxModule): void {
     *     // English tends to use “these” and ‘these’
     *     configureProperties(sxModule, xq`self::*[@xml:lang="en"]`, { double: ['“', '”'], single: ['‘', '’'] });
     *     // While French is keen on using «these» and ‹these›
     *     configureProperties(sxModule, xq`self::*[@xml:lang="fr"]`, { double: ['«', '»'], single: ['‹', '›'] });
     *     // And German chose „these“ and ‚these‘
     *     configureProperties(sxModule, xq`self::*[@xml:lang="de"]`, { double: ['„', '“'], single: ['‚', '‘'] });
     *
     *     // Turn it off for codeblocks or any preformatted text where authors will want to insert " instead of “ or ”
     *     configureProperties(sxModule, xq`self::codeblock`, { double: ['"', '"'], single: ["'", "'"] });
     * };
     * ```
     *
     * @fontosdk
     */
    quoteStyle?: CvkQuoteStyleConfiguration;
};
/**
 * @remarks
 * Options specific to the anchor families.
 *
 * @fontosdk importable
 *
 * @see configureAsInlineAnchorToFrame
 * @see configureAsInlineAnchorToStructure
 * @see configureAsInlineAnchorToStructureWithBlock
 * @see configureAsInlineAnchorToStructureWithLine
 */
export declare type AnchorFamilyOptions = {
    /**
     * @remarks
     * Override the item selector used for numbering the anchor. Equivalent to
     * the `itemSelector` argument of {@link createNumberingWidget}.
     *
     * Not used if the `createInnerJsonMl` option is specified.
     *
     * Defaults to the same selector used to configure the anchor family.
     *
     * @fontosdk
     */
    numberingItemSelector?: XPathTest | XQExpression;
};
/**
 * @remarks
 * Options for families that represent some type of reference, such as images
 * and links.
 *
 * @fontosdk importable
 */
export declare type ReferenceFamilyOptions = {
    /**
     * @remarks
     * An XPath query resulting in the reference of the image. Often `@src` or
     * similar.
     *
     * @fontosdk
     */
    referenceQuery: XPathQuery | XQExpression;
};
/**
 * Options for widgets that display an icon
 *
 * @fontosdk importable
 */
export declare type IconWidgetOptions = {
    /**
     * @remarks
     * The operation to execute on click.
     *
     * @fontosdk
     */
    clickOperation?: string;
    /**
     * @remarks
     * The id of the popover to be opened on click.
     *
     * @fontosdk
     */
    clickPopoverComponentName?: string;
    /**
     * @remarks
     * The data that should be passed to the popover opened on click.
     *
     * @fontosdk
     */
    popoverData?: {
        /**
         * @fontosdk
         */
        [key: string]: unknown;
    };
    /**
     * @remarks
     * The initial data for the operation.
     *
     * @fontosdk
     */
    clickOperationInitialData?: OperationData;
    /**
     * @remarks
     * A message which will be displayed in the tooltip.
     *
     * @fontosdk
     */
    tooltipContent?: string;
    /**
     * @remarks
     * Whether or not to this widget is rendered inline with other text.
     *
     * @fontosdk
     */
    isInline?: boolean;
};
/**
 * @remarks
 * The valid numbering styles used in {@link NumberingWidgetOptions},
 * {@link HierarchicalNumberingWidgetOptions}, and {@link ConfigureAsListElementsOptionsList}.
 *
 * @fontosdk importable
 */
export declare type CvkNumberingStyle = 'arabicAbjadi' | 'arabicAbjadNumeral' | 'arabicAlifBaTa' | 'arabicIndicNumeral' | 'decimal' | 'hebrewAlefBet' | 'hebrewNumeral' | 'lowerAlpha' | 'lowerGreek' | 'lowerRoman' | 'persianNumeral' | 'upperAlpha' | 'upperGreek' | 'upperRoman';
/**
 * @remarks
 * Options for numbering widgets and anchor families (when using the default
 * appearance).
 *
 * @fontosdk importable
 */
export declare type NumberingWidgetOptions = {
    /**
     * @remarks
     * The numbering style to use.
     *
     * @fontosdk
     */
    numberingStyle?: CvkNumberingStyle;
    /**
     * @remarks
     * An {@link XPathTest} or {@link XQExpression} returning true for elements
     * which define the scope.
     *
     * @fontosdk
     */
    containerSelector?: XPathTest | XQExpression;
    /**
     * @remarks
     * When present, the prefix will be added at in front of the number.
     *
     * @fontosdk
     */
    prefix?: string;
    /**
     * @remarks
     * When present, the suffix will be added at after the number.
     *
     * @fontosdk
     */
    suffix?: string;
    /**
     * @remarks
     * A message which will be displayed in the tooltip.
     *
     * @fontosdk
     */
    tooltipContent?: string;
};
/**
 * @remarks
 * Options for hierarchical numbering.
 *
 * @fontosdk importable
 */
export declare type HierarchicalNumberingWidgetOptions = {
    /**
     * @remarks
     * The numbering styles to use.
     *
     * @fontosdk
     */
    numberingStyles?: CvkNumberingStyle[];
    /**
     * @remarks
     * An {@link XPathTest} or {@link XQExpression} returning true for elements
     * which define the scope.
     *
     * @fontosdk
     */
    containerSelector?: XPathTest | XQExpression;
    /**
     * @remarks
     * When present, the prefix will be added at in front of the number.
     *
     * @fontosdk
     *
     * @deprecated Use the `containerSelector` option instead.
     */
    prefix?: string;
    /**
     * @remarks
     * When present, the suffix will be added at after the number.
     *
     * @fontosdk
     */
    suffix?: string;
    /**
     * @remarks
     * A message which will be displayed in the tooltip.
     *
     * @fontosdk
     */
    tooltipContent?: string;
};
/**
 * Options for the {@link fonto:curated-text-in-node} and
 * {@link fonto:curated-text-in-range} XPath functions.
 *
 * @remarks
 * While this is documented in terms of a TypeScript type, the actual options
 * argument for these functions needs to be represented by an XQuery map. For
 * example, you can use the following syntax to enable the `dfcs` option:
 *
 * ```
 * fonto:curated-text-in-node(./title, map { "dfcs": true() })
 * ```
 *
 * @fontosdk importable
 */
export declare type CuratedTextOptions = {
    /**
     * @remarks
     * Whether to generate newlines between blocks.
     *
     * Defaults to `true`.
     *
     * @fontosdk
     */
    newlines?: boolean;
    /**
     * @remarks
     * Whether to generate directional formatting characters to preserve
     * directionality of parts of the content
     *
     * Defaults to `false`.
     *
     * @fontosdk
     */
    dfcs?: boolean;
};
export {};
