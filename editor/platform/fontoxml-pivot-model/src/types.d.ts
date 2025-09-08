import type PivotNodeTypes from './PivotNodeTypes';
/**
 * @remarks
 * A PivotModelTransformerConfig object described a translation between a DOM
 * node and a node in the pivot model used for pasting content across schemas.
 *
 * # Examples
 *
 * Match any inline as a strong, and any strong as an inline
 *
 * ```json
 * { qualifiedName: 'strong', type: PivotNodeTypes.inline }
 * ```
 *
 * Using flags
 *
 * ```json
 * { qualifiedName: 'i', type: PivotNodeTypes.inline, 'flags': ['italic'] }
 * ```
 *
 * HTML definition lists
 *
 * ```json
 * {
 *   qualifiedName: 'DL',
 *   type: PivotNodeTypes.group,
 *   contents: [
 *     { qualifiedName: 'DD', type: PivotNodeTypes.frame, contents: [{ qualifiedName: null, type: PivotNodeTypes.block }] },
 *     { qualifiedName: 'DT', type: PivotNodeTypes.frame, contents: [{ qualifiedName: null, type: PivotNodeTypes.block }] }
 *   ]
 * }
 * ```
 *
 * By default, a text transformer is registered under the key `text`.
 *
 * @fontosdk importable
 */
export declare type PivotModelTransformerConfig = {
    /**
     * @remarks
     * The name of the element in the DOM. If the qualifiedname and the localname are
     * both omitted, there will be no counterpart of a pivot node in the resulting DOM.
     * This is used to set the localName and namespaceUri using the {@link
     * NamespaceManager}.
     *
     * @fontosdk
     */
    qualifiedName?: string;
    /**
     * @remarks
     * The local name of the element in the DOM. If the localName and the qualifiedname
     * are both omitted, there will be no counterpart of a pivot node in the resulting
     * DOM.
     *
     * @fontosdk
     */
    localName?: string;
    /**
     * @remarks
     * The namespace uri of the element in the dom. Though this can be set manually, it
     * is possible to set the qualifiedName property and rely on the automatic fall
     * back to the namespaceManager.
     *
     * @fontosdk
     */
    namespaceUri?: string;
    /**
     * @remarks
     * The attributes which need to be specified on elements this transformer handles.
     * The key is the qualified name of the attribute.
     *
     * @fontosdk
     */
    attributes?: {
        /**
         * @fontosdk
         */
        [key: string]: string;
    };
    /**
     * @remarks
     * The attributes which will be copied to and from the pivot model. Right now, only
     * the `reference` attribute is supported. Add the configuration
     * `copyAttributes: {reference: 'href'}` to link the `href` attribute to the
     * `reference` generic attribute.
     *
     * @fontosdk
     */
    copyAttributes?: {
        /**
         * @fontosdk
         */
        [key: string]: string;
    };
    /**
     * @remarks
     * The type of the pivot node to output in the pivot tree. If ommited, there will
     * be no pivot node in the resulting DOM.
     *
     * @fontosdk
     */
    type?: PivotNodeTypes;
    /**
     * @remarks
     * An array of strings further describing a pivot node outputted and accepted by
     * the transformer.
     *
     * @fontosdk
     */
    flags?: ('bold' | 'italic' | 'ordered-list' | 'small-caps' | 'strikethrough' | 'subscript' | 'superscript' | 'underline' | 'unordered-list')[];
    /**
     * @remarks
     * An array of configured transformers (or keys of configurations) which are only
     * valid to be used directly inside the outer transformer.
     *
     * @fontosdk
     */
    contents?: (PivotModelTransformerConfig | string)[];
    /**
     * @remarks
     * A string identifying a transformer. The key is used to refer to the transformer
     * in a contents array.
     *
     * @fontosdk
     */
    key?: string;
    /**
     * @remarks
     * Decides if the pivot node or the DOM should be traversed further. This can be
     * used for FONT or META elements present in HTML DOMs, which are never
     * interesting.
     *
     * @fontosdk
     */
    ignoreContents?: boolean;
    /**
     * @remarks
     * Signals the structure should be transformed as a table. The kind of table is
     * decided by the name and attributes of the table.
     *
     * @fontosdk
     */
    isTable?: boolean;
    /**
     * @remarks
     * The qualified name of the cells, required when isTable is true
     *
     * @fontosdk
     */
    cellQualifiedName?: string;
    /**
     * @remarks
     * Some tables require a wrapping element around the element that is actually
     * configured to represent the table in Fonto (See {@link configureAsTableElements}).
     * If isTable is true and this is specified, the element specified will be
     * automatically created around the table when one is pasted.
     *
     * @fontosdk
     */
    figureQualifiedName?: string;
};
