import type { ContentQualityFrontendXPathAnnotatorConfiguration } from './types';
/**
 * @remarks
 * Configures a frontent XPath annotator for Content Quality.
 * These annotators should match an XML element and will be visualised by Content Quality.
 *
 * As with regular Content Quality annotations, an annotation type must still be registered
 * using the {@link registerContentQualityAnnotationType}.
 *
 * Annotations generated only live in the frontend of Content Quality.
 *
 * @example
 * The example below shows how the selector should match a paragraph that starts with the text 'NOTE'.
 * In this case, the paragraph should likely have been a note element to begin with.
 *
 * ```typescript
 * registerFrontendXPathAnnotator({
 *	annotationTypeNamespaceURI: '',
 *	annotationTypeLocalName: 'myFirstAnnotationType',
 *	selector: `self::p/text()[starts-with(., 'NOTE')]`,
 * });
 * ```
 *
 * @fontosdk importable
 *
 * @param config - The annotator configuration.
 */
export default function registerFrontendXPathAnnotator(config: ContentQualityFrontendXPathAnnotatorConfiguration): void;
