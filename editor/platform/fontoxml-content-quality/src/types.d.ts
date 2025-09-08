import type { ComponentType } from 'react';
import type { CmsClientRequestContext } from 'fontoxml-connector/src/types';
import type { FdsIconName } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { FontoElementNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type { XPathObserver } from 'fontoxml-indices/src/types';
import type { ContextualOperation, ContextualOperationMenuGroup, ContextualOperationMenuItemWithDrop } from 'fontoxml-operations/src/types';
import type ReturnTypes from 'fontoxml-selectors/src/ReturnTypes';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Configuration for Content Quality to be used in the {@link
 * ConfigurationValueTypes."content-quality-configuration"} configuration variable.
 * Typically you only need to set the baseIETFLanguageQuery and
 * nodeIETFLanguageQuery if you don't use the `xml:lang` attribute for languages or
 * have you own default fallback language.
 *
 * @see {@link content-quality-configuration}
 *
 * @fontosdk importable
 */
export declare type ContentQualityConfiguration = {
    /**
     * @remarks
     * Indicates if Content Quality should be active on load. Defaults to `false`.
     *
     * @fontosdk
     */
    isEnabledOnLoad?: boolean;
    /**
     * @remarks
     * An {@link XPathTest} or {@link XQExpression} which must return the base language string for a block in
     * IETF BCP-47 format. This can be gotten either from the block node, ancestor node or a
     * default language fallback. Defaults to
     * `(ancestor-or-self::*[@xml:lang][1]/@xml:lang, "en-US")[1]`.
     *
     * ```javascript
     * // Fixed language
     * configurationManager.set('content-quality-configuration', {
     * 	baseIETFLanguageQuery: xq`"en-US"`,
     * });
     * ```
     *
     * ```javascript
     * // Custom language attribute using underscores
     * configurationManager.set('content-quality-configuration', {
     * 	baseIETFLanguageQuery: xq`(ancestor-or-self::*[@language][1]/@language/replace(., "_", "-"), "en-US")[1]`,
     * });
     * ```
     *
     * ```javascript
     * // Custom language attribute with mapping
     * configurationManager.set('content-quality-configuration', {
     * 	baseIETFLanguageQuery: xq`(ancestor-or-self::*[@language][1]/editorName:getLang(@language), "en-US")[1]`,
     * });
     * ```
     *
     * ```javascript
     * // Register custom language mapping function
     * registerCustomXPathFunction('editorName:getLang', [ 'xs:string?' ], 'xs:string?', function (dynamicContext, language) {
     *     return mapLanguageToIETF(language) || null;
     * });
     * ```
     *
     * @fontosdk
     */
    baseIETFLanguageQuery?: XPathTest | XQExpression;
    /**
     * @remarks
     * An {@link XPathTest} or {@link XQExpression} which is used on descendant nodes of a block and
     * optionally returns an IETF BCP-47 language code.
     *
     * The query is used to mark the language of descendant nodes that differ from its ancestry.
     *
     * This should not look at ancestors nor return a default language. For that
     * you should use the {@link ContentQualityConfiguration.baseIETFLanguageQuery}.
     *
     * Defaults to `@Q{http://www.w3.org/XML/1998/namespace}lang`.
     *
     * ```xquery
     * (: Custom language attribute with mapping :) @language => editorName:getLang()
     * ```
     *
     * @fontosdk
     */
    nodeIETFLanguageQuery?: XPathTest | XQExpression;
    /**
     * @remarks
     * The timeout in milliseconds used for debouncing backend requests on content
     * mutations. Defaults to `200`.
     *
     * @fontosdk
     */
    checkTimeout?: number;
    /**
     * @remarks
     * A test which is used on blocks to determine if they should be skipped from analysis.
     *
     * @fontosdk
     */
    skipBlockTest?: XPathTest | XQExpression;
    /**
     * @remarks
     * A set of queries that will be evaluated for every block that is being analyzed.
     * Its results can be used within the condition of an {@link fonto-documentation/docs/configure/learn-more-about/analysis-file/compositors.xml#id-8cd41972-32af-49ee-fcec-9b5e13780d5e | if analytic}
     * in the analysis configuration to conditionally analyze content.
     *
     * The query results are observed for changes. In case a change is being observed,
     * a new analysis for that block is triggered. The query could thus also be used
     * to invalidate a block without changes to the block's XML.
     *
     * @fontosdk
     */
    blockDataQueries?: ContentQualityBlockDataQueries;
};
/**
 * @remarks
 * Represents a unique identifier for a Fonto Content Quality annotation.
 *
 * @fontosdk importable
 */
export declare type ContentQualityAnnotationIdentifier = string;
/**
 * @remarks
 * A color for a Content Quality annotation. Can be one of the following:
 *
 * - red
 * - pure-red
 * - pink
 * - hot-pink
 * - purple
 * - deep-purple
 * - indigo
 * - blue
 * - pure-blue
 * - light-blue
 * - cyan
 * - teal
 * - green
 * - pure-green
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
 * - pure-black
 *
 * @fontosdk importable
 */
export declare type ContentQualityAnnotationColor = string;
/**
 * @remarks
 * Metadata for an annotation as returned by the annotator.
 *
 * @fontosdk importable
 */
export declare type ContentQualityAnnotationMetadata = {
    [key: string]: unknown;
};
/**
 * @remarks
 * A callback function that returns contextual operations.
 *
 * This function should return the ContextualOperations for this annotation.
 *
 * Note that the Content Quality product already renders the heading and the 'Show
 * more details' button on the root level. Do not render a menuGroupHeading on the
 * root level of your configuration, or make sure it does not conflict with the
 * product generated heading.
 *
 * ### Example usage
 *
 * ```javascript
 * (annotationId, metadata) => {
 *     if (!annotationId || !metadata || !metadata.replacements) {
 *         return [];
 *     }
 *
 *     return metadata.replacements
 *         .map(replacement => {
 *             return {
 *                 operationData: {
 *                     annotationId,
 *                     text: replacement
 *                 },
 *                 name: 'my-custom-operation',
 *                 label: replacement,
 *                 icon: 'fas fa-font'
 *             };
 *         })
 *         .slice(0, 6);
 * };
 * ```
 *
 * @see {@link ContentQualityAnnotationTypeConfiguration}
 * @see {@link registerContentQualityAnnotationType}
 *
 * @fontosdk importable
 *
 * @param annotationData - Annotation data to determine the operations for.
 *
 * @returns The contextual operations for this annotation.
 */
export declare type ContentQualityCreateContextualOperationsCallback = (annotationData: {
    /**
     * {@inheritDoc ContentQualityAnnotationIdentifier}
     *
     * @fontosdk
     */
    annotationId: ContentQualityAnnotationIdentifier;
    /**
     * {@inheritDoc ContentQualityAnnotationMetadata}
     *
     * @fontosdk
     */
    metadata: ContentQualityAnnotationMetadata;
}) => (ContextualOperation | ContextualOperationMenuGroup | ContextualOperationMenuItemWithDrop)[];
/**
 * @remarks
 * This page describes the props Fonto passes to your card content component.
 *
 * @fontosdk importable
 */
export declare type ContentQualityCardContentComponentProps = {
    /**
     * {@inheritDoc ContentQualityAnnotationIdentifier}
     *
     * @fontosdk
     */
    annotationId: ContentQualityAnnotationIdentifier;
    /**
     * {@inheritDoc ContentQualityAnnotationMetadata}
     *
     * @fontosdk
     */
    metadata: ContentQualityAnnotationMetadata;
};
/**
 * @remarks
 * The configuration for registering an XPath annotator.
 *
 * @see {@link registerFrontendXPathAnnotator}
 *
 * @fontosdk importable
 */
export declare type ContentQualityFrontendXPathAnnotatorConfiguration = {
    /**
     * @remarks
     * A selector to the element that this is an annotation for.
     *
     * Note that these selectors should be written in a specific way, see the performance paragraph of
     * {@link fonto-documentation/docs/configure/learn-more-about/mutation-hooks.xml}.
     *
     * @fontosdk
     */
    selector: XPathTest | XQExpression;
    /**
     * @remarks
     * The local name of the annotation type that's registered for this check.
     *
     * See {@link registerContentQualityAnnotationType} for more information.
     *
     * @fontosdk
     */
    annotationTypeLocalName: string;
    /**
     * @remarks
     * The namespace URI where the annotation type resides.
     *
     * See {@link registerContentQualityAnnotationType} for more information.
     *
     * @fontosdk
     */
    annotationTypeNamespaceURI: string;
};
/**
 * @remarks
 * The configuration for registering a Content Quality annotation type.
 *
 * @see {@link registerContentQualityAnnotationType}
 *
 * @fontosdk importable
 */
export declare type ContentQualityAnnotationTypeConfiguration = {
    /**
     * @remarks
     * The namespace URI where the annotation type resides.
     *
     * @fontosdk
     */
    namespaceURI: string;
    /**
     * @remarks
     * The local name (within the given namespaceURI) of the annotation type.
     *
     * @fontosdk
     */
    localName: string;
    /**
     * @remarks
     * The heading that will be used when rendering annotations of this type.
     *
     * @fontosdk
     */
    heading: string;
    /**
     * @remarks
     * The color that will be used when rendering annotations of this type.
     *
     * @fontosdk
     */
    color: ContentQualityAnnotationColor;
    /**
     * @remarks
     * The icon that will be used when rendering annotations of this type. This should
     * be one of the
     * [Font Awesome](fonto-documentation/docs/configure/learn-more-about/font-awesome.xml)
     * icons. Do not include the fa- prefix, just use the icon names as-is from the
     * documentation.
     *
     * @fontosdk
     */
    icon: FdsIconName;
    /**
     * @remarks
     * A ReactComponent for the visualization of the card for annotations of this type.
     * Receives the annotationId as a prop, string.
     *
     * @fontosdk
     */
    CardContentComponent: ComponentType<ContentQualityCardContentComponentProps>;
    /**
     * @remarks
     * Optional. The text decoration in the content for annotations of this type. Can
     * be `wavy-underline` or `underline`. Defaults to `wavy-underline`.
     *
     * @fontosdk
     */
    decoration?: string | null;
    /**
     * @remarks
     * Optional. A callback function for the contextual operations for annotations of
     * this type.
     *
     * @fontosdk
     */
    createContextualOperations?: ContentQualityCreateContextualOperationsCallback | null;
};
/**
 * @fontosdk importable
 */
export declare type ContentQualityAnnotationTypesCategory = {
    /**
     * The identifier of the category.
     *
     * @fontosdk
     */
    id: string;
    /**
     * The human readable label of the category (displayed at the filter
     * checkbox).
     *
     * @fontosdk
     */
    label: string;
    /**
     * Optional further explanation of the category (displayed on the filter
     * checkbox as a tooltip).
     *
     * @fontosdk
     */
    description?: string;
};
/**
 * @remarks
 * It is composed by a data property name ask a key, which will be
 * used as an identifier in the analysis configuration file. Then,
 * the values are XPath queries evaluated to the value of the data
 * property.
 *
 * Finally, note that all these queries are executed for every block
 * that is sent for analysis.
 *
 * @fontosdk
 */
export declare type ContentQualityBlockDataQueries = {
    /**
     * @remarks
     * The key is used as the identifier of a single block data query.
     *
     * @fontosdk
     */
    [key: string]: {
        /**
         * @remarks
         * The expected return type of the query.
         *
         * @fontosdk
         */
        returnType: ReturnTypes.BOOLEAN | ReturnTypes.NUMBER | ReturnTypes.STRING;
        /**
         * @remarks
         * The data query.
         *
         * @fontosdk
         */
        query: XPathTest | XQExpression;
    };
};
