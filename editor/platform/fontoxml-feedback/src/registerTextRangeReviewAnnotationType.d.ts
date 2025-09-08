import type { ReviewAnnotationTypeId, TextRangeReviewAnnotationOptions } from './types';
/**
 * @remarks
 * Registers a text range review annotation type under the given id. Text range
 * annotations only apply to text ranges.
 *
 * Example usage can be found here:
 * https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/install.ts
 *
 * For annotations on objects see {@link registerObjectReviewAnnotationType}. For
 * annotations on the whole loaded publication, see {@link
 * registerPublicationReviewAnnotationType}.
 *
 * @fontosdk importable
 *
 * @param id                               -
 * @param textRangeReviewAnnotationOptions -
 */
export default function registerTextRangeReviewAnnotationType(id: ReviewAnnotationTypeId, textRangeReviewAnnotationOptions: TextRangeReviewAnnotationOptions): void;
