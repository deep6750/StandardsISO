import type { PublicationReviewAnnotationOptions, ReviewAnnotationTypeId } from './types';
/**
 * @remarks
 * Registers a publication review annotation type under the given id. Publication
 * annotations only apply to the whole publication.
 *
 * Example usage can be found here:
 * https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/install.ts
 *
 * For annotations on objects see {@link registerObjectReviewAnnotationType}. For
 * annotations on text, see {@link registerTextRangeReviewAnnotationType}.
 *
 * @fontosdk importable
 *
 * @param id                                 -
 * @param publicationReviewAnnotationOptions -
 */
export default function registerPublicationReviewAnnotationType(id: ReviewAnnotationTypeId, publicationReviewAnnotationOptions: PublicationReviewAnnotationOptions): void;
