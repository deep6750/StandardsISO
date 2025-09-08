import type { ContentQualityAnnotationTypesCategory } from './types';
/**
 * @remarks
 * Add configuration to group one or more annotation types in an annotation type
 * category. Categories are helpful when you have multiple annotation types and
 * want authors to be able to filter between these types.
 *
 * See {@link
 * fonto-documentation/docs/configure/content-quality-category-filters.xml |
 * Configuring category filters} for more information.
 *
 * ### Backend category filtering
 *
 * The category identifier can be used in the Fonto Content Quality back-end. Use
 * the `if` analytic together with the `enabled-categories-includes()` XPath
 * function to conditionally execute analytics based on the enabled categories.
 *
 * ### Example usage
 *
 * ```javascript
 * import registerContentQualityAnnotationTypesCategory from 'fontoxml-content-quality/src/registerContentQualityAnnotationTypesCategory';
 * registerContentQualityAnnotationTypesCategory(
 *     {
 *         id: 'spelling-and-grammar'
 *         label: t('Spelling & Grammar'),
 *         description: t('See suggestions for spelling & grammar mistakes')
 *     },
 *     [
 *         { namespaceURI: 'urn:fontoxml:content-quality:language-tool:1.0.0', localName: 'grammar-error' },
 *         { namespaceURI: 'urn:fontoxml:content-quality:language-tool:1.0.0', localName: 'spelling-error' }
 *     ]
 * );
 * ```
 *
 * @see {@link registerContentQualityAnnotationType}
 *
 * @fontosdk importable
 *
 * @param category             -
 * @param annotationTypeIds    - A list of objects with the namespaceURI and localName of the
 *                               annotation type you want to associate with this category. These are
 *                               the same as used in {@link registerContentQualityAnnotationType}.
 */
export default function registerContentQualityAnnotationTypesCategory(category: ContentQualityAnnotationTypesCategory, annotationTypeIds: {
    /**
     * @fontosdk
     */
    namespaceURI: string;
    /**
     * @fontosdk
     */
    localName: string;
}[]): void;
