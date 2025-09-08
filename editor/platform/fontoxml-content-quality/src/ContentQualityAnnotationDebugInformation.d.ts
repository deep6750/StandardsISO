import type { FC } from 'react';
import type { ContentQualityAnnotationIdentifier } from './types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The identifier of the annotation to show the text, type, and metadata of.
     *
     * @fontosdk
     */
    annotationId: ContentQualityAnnotationIdentifier;
};
/**
 * @remarks
 * Render information about an annotation, which can be used in the navigator
 * details components to help development.
 *
 * NOTE: This component should not be used in production and is only indented to
 * aid a developer in creating or debugging an annotation. This component does not
 * provide a good User Experience for end-users, and its content and layout may
 * change without notice.
 *
 * ```javascript
 * import ContentQualityAnnotationDebugInformation from 'fontoxml-content-quality/src/ContentQualityAnnotationDebugInformation';
 *
 * ...
 *
 * return (<ContentQualityAnnotationDebugInformation annotationId={annotationId} />);
 * ```
 *
 * @fontosdk importable
 */
declare const ContentQualityAnnotationDebugInformation: FC<Props>;
export default ContentQualityAnnotationDebugInformation;
