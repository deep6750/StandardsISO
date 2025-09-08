import type { FC } from 'react';
import type { ContentQualityAnnotationIdentifier } from './types';
/**
 * @remarks
 * Renders an inline container, with multi-line text which has the same underline
 * decoration applied to it as you see in the content view, based on the annotation
 * type.
 *
 * ### Example usage
 *
 * ```javascript
 * import ContentQualityTextWithAnnotationStyle from 'fontoxml-content-quality/ContentQualityTextWithAnnotationStyle';
 * <ContentQualityTextWithAnnotationStyle annotationId={annotationId} />
 * ```
 *
 * @fontosdk importable
 */
declare const ContentQualityTextWithAnnotationStyle: FC<{
    /**
     * @remarks
     * The identifier of the annotation to show the text, type, and metadata of.
     *
     * @fontosdk
     */
    annotationId: ContentQualityAnnotationIdentifier;
}>;
export default ContentQualityTextWithAnnotationStyle;
