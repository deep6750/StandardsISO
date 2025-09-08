import type { DefaultTextContainerInsertBehavior } from 'fontoxml-base-flow/src/types';
import type { CvkNumberingStyle, CvkWidget } from 'fontoxml-families/src/types';
import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Default list styles.
 *
 * @fontosdk importable
 */
export declare enum ListStyles {
    /**
     * @remarks
     * The default style for a bulleted list.
     *
     * @fontosdk
     */
    BULLETED = "BULLETED",
    /**
     * @remarks
     * The default style for a numbered list.
     *
     * @fontosdk
     */
    NUMBERED = "NUMBERED",
    /**
     * @remarks
     * The default style for an unmarked list.
     *
     * @fontosdk
     */
    EMPTY = "EMPTY"
}
/**
 * @fontosdk
 */
declare type ConfigureAsListElementsOptionsList = {
    /**
     * @remarks
     * The node name of the list. This is used for the auto create list macro.
     *
     * @fontosdk
     */
    nodeName?: string;
    /**
     * @remarks
     * Attributes of the list. This is used for the auto create list macro.
     *
     * @fontosdk
     */
    attributes?: Object;
    /**
     * @remarks
     * A selector matching the list which to configure. If this selector is
     * absent, it will be generated from the `nodeName` and attributes. This can
     * be set as well as the `nodeName` and `attributes` to further refine when
     * to use the specified styling for the list.
     *
     * @fontosdk
     */
    selector?: XPathTest | XQExpression;
    /**
     * @remarks
     * A list of triggers that should automatically create a list of this type.
     *
     * @fontosdk
     */
    macroTriggers?: string[];
    /**
     * @remarks
     * The priority of this list configuration.
     *
     * @fontosdk
     */
    priority?: number;
    /**
     * @remarks
     * The kind of list to render. Influences the markers numbered vs. bulleted
     * vs. empty vs. custom.
     *
     * This can have one of the following values:
     * * One of the {@link ListStyles | list styles}: {@link ListStyles.BULLETED},
     *   {@link ListStyles.NUMBERED}, or {@link ListStyles.EMPTY}
     * * An array of strings, which uses each string as the bullet character for
     *   a level of the list
     * * An array of objects having a `format` property specifying the
     *   {@link CvkNumberingStyle | numbering style} to use for each level of the
     *   list
     * * A {@link CvkWidget | widget}, which is placed on the item. The widget
     *   has the `sourceNode` set to the list item
     *
     * @fontosdk
     */
    style: {
        /**
         * @fontosdk
         */
        format: CvkNumberingStyle;
    }[] | CvkWidget | ListStyles | string[];
};
/**
 * @fontosdk
 */
declare type ConfigureAsListElementsOptionsItem = {
    /**
     * @remarks
     * The nodeName of the items this list contains.
     *
     * @fontosdk
     */
    nodeName: string;
    /**
     * @remarks
     * Specify how the optional label element works. Label elements can be used
     * to manually number a list. They should not influence unwrapping lists to
     * convert them to paragraphs.
     *
     * @fontosdk
     */
    labelSelector?: XPathTest | XQExpression;
    /**
     * @remarks
     * An additional selector for the items in the list. Defaults to
     * `self::<nodeName>`.
     *
     * @fontosdk
     */
    selector?: XPathTest | XQExpression;
};
/**
 * @fontosdk
 */
declare type ConfigureAsListElementsOptionsParagraph = {
    /**
     * @remarks
     * The nodeName of the paragraph in the list, if any.
     *
     * @fontosdk
     */
    nodeName?: string;
    /**
     * @remarks
     * Whether the paragraph will be always inserted or only when needed.
     *
     * @fontosdk
     */
    insert?: DefaultTextContainerInsertBehavior;
};
/**
 * @fontosdk
 */
declare type ConfigureAsListElementsOptions = {
    /**
     * @remarks
     * Everything configuring the list.
     *
     * @fontosdk
     */
    list: ConfigureAsListElementsOptionsList;
    /**
     * @remarks
     * Everything configuring the list item.
     *
     * @fontosdk
     */
    item: ConfigureAsListElementsOptionsItem;
    /**
     * @remarks
     * Everything configuring the paragraph. If absent, there are no paragraphs
     * in the list items.
     *
     * @fontosdk
     */
    paragraph?: ConfigureAsListElementsOptionsParagraph;
};
/**
 * @remarks
 * Configure a list-like structure existing of a list container element with
 * children representing list items.
 *
 * Lists may be nested. The options.list.style property may be used to trigger
 * different numbering or bulleting styles.
 *
 * Some schemata allow lists to specify the list item numbering with an additional
 * element. Use the `options.listItem.labelSelector` to mark these elements as
 * labels. These labels will automatically be removed when converting a list to a
 * number of paragraphs.
 *
 * This function sets the isContextMenuScopeBoundary option to true for the
 * list element.
 *
 * ## Automatically creating lists
 *
 * After typing your keys at the beginning of a paragraph, pressing space key will
 * trigger the list macro and create your list. These macros can be undone by
 * pressing the backspace key.
 *
 * Set the `list.nodeName` and use one of the predetermined list styles, like
 * {@link ListStyles.NUMBERED} to enable the default settings of the auto create
 * list macro:
 *
 * - typing "1. " will insert a numbered list.
 * - typing "\* " will insert a bullet list.
 *
 * It is possible to change default macro triggers or set special macro triggers
 * corresponding to your special list styles. Set `list.macroTriggers` as an array
 * of trigger strings. If you set an empty array for `list.macroTriggers` for a
 * predetermined macro list, it will disable the macro for that list.
 *
 * Set the `enable-experiment/enable-auto-create-list-macro` configuration variable
 * to false to disable the automatic registration of the list macro. This will
 * still allow setting the `macroTriggers` option to manually defined them.
 *
 * ## Examples
 *
 * The configuration of a normal unordered list, <ul>, using <li> and <p> inside
 * list items, could look like this:
 *
 * ```ts
 * configureAsListElements(sxModule, {
 *   list: {
 *     selector: xq`self::ul`,
 *     nodeName: 'ul',
 *     style: ListStyles.BULLETED
 *   },
 *   item: {
 *     selector: xq`self::li`,
 *     nodeName: 'li'
 *   },
 *   paragraph: {
 *     nodeName: 'p'
 *   }
 * });
 * ```
 *
 * An example of a list for which the bullet type is determined by the
 * `outputclass` attribute on the list using a {@link createLabelQueryWidget}:
 *
 * ```ts
 * configureAsListElements(sxModule, {
 *   list: {
 *     selector: xq`self::ul`,
 *     nodeName: 'ul',
 *     style: createLabelQueryWidget(xq`if (self::li[parent::ul[@outputclass = "openBullet"]]) then "\u25cb" else "\u25cf"`)
 *   },
 *   item: {
 *     selector: xq`self::li`,
 *     nodeName: 'li'
 *   },
 *   paragraph: {
 *     nodeName: 'p'
 *   }
 * });
 * ```
 *
 * An example of a list for which the `outputclass` attribute overrides the
 * style of the list item using a combination of {@link configureProperties}
 * and {@link createLabelQueryWidget}:
 *
 * ```ts
 * configureAsListElements(sxModule, {
 *   list: {
 *     selector: xq`self::ul`,
 *     nodeName: 'ul',
 *     style: ListStyles.BULLETED
 *   },
 *   item: {
 *     selector: xq`self::li`,
 *     nodeName: 'li'
 *   },
 *   paragraph: {
 *     nodeName: 'p'
 *   }
 * });
 *
 * configureProperties(sxModule, xq`self::li[@outputclass]`, {
 *   blockBefore: [createLabelQueryWidget(xq`@outputclass`)],
 * });
 * ```
 *
 * An example of a list for which the numbering represented with a {@link
 * createLabelQueryWidget}, displays `lowerAlpha`, and modifies its
 * representation is:
 *
 * ```ts
 * configureAsListElements(sxModule, {
 *   list: {
 *     selector: xq`self::ul`,
 *     nodeName: 'ul',
 *     style: createNumberingWidget(xq`self::li[parent::ul]`, {
 *       containerSelector: xq`self::ul`,
 *       numberingStyle: 'lowerAlpha',
 *       suffix: ')'
 *     })
 *   },
 * 	 item: {
 *     selector: xq`self::li`,
 *     nodeName: 'li'
 * 	 },
 *   paragraph: {
 *     nodeName: 'p'
 *   }
 * });
 * ```
 *
 * An example of a list that uses different preconfigured indent styles for
 * each indentation level is:
 *
 * ```ts
 * configureAsListElements(sxModule, {
 *   list: {
 *     selector: xq`self::ul`,
 *     nodeName: 'ul',
 *     style: [
 *       { format: 'decimal' },
 *       { format: 'lowerAlpha' },
 *       { format: 'lowerRoman' }
 *     ]
 *   },
 *   item: {
 *     selector: xq`self::li`,
 *     nodeName: 'li',
 *   },
 *   paragraph: {
 *     nodeName: 'p',
 *   },
 * });
 * ```
 * The styling is repeated when the forth indentation level is inserted.
 *
 * An example of a list that uses custom characters as bullets for different
 * indentation levels is:
 *
 * ```ts
 * configureAsListElements(sxModule, {
 *   list: {
 *     selector: xq`self::ul`,
 *     nodeName: 'ul',
 *     style: ['😀', '😁', '😂']
 *   },
 *   item: {
 *     selector: xq`self::li`,
 *     nodeName: 'li',
 *   },
 *   paragraph: {
 *     nodeName: 'p',
 *   },
 * });
 * ```
 *
 * The styling is repeated when the forth indentation level is inserted.
 *
 * An example of a list for configuring list with custom style and macro keys is:
 *
 * ```ts
 * configureAsListElements(sxModule, {
 *   list: {
 *     selector: xq`self::ul`,
 *     nodeName: 'ul',
 *     style: ['\u2013'],
 *     macroTriggers: ['-', '_']
 *   },
 *   item: {
 *     selector: xq`self::li`,
 *     nodeName: 'li'
 *   },
 *   paragraph: {
 *     nodeName: 'p'
 *   }
 * });
 * ```
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule - The sxModule to use for configuring the elements.
 * @param options  - Configuration options.
 */
declare function configureAsListElements(sxModule: SxModule, options: ConfigureAsListElementsOptions): void;
export default configureAsListElements;
