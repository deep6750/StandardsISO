import type { ObjectReviewAnnotationOptions, ReviewAnnotationTypeId } from './types';
/**
 * @remarks
 * Registers a object review annotation type under the given id. Object annotations
 * only apply to the objects that match the enabledSelector set in the options.
 *
 * Example usage can be found here:
 * https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/install.ts
 *
 * For annotations on the whole loaded publication, see {@link
 * registerPublicationReviewAnnotationType}. For annotations on text, see {@link
 * registerTextRangeReviewAnnotationType}.
 *
 * @fontosdk importable
 *
 * @param id                            -
 * @param objectReviewAnnotationOptions -
 */
export default function registerObjectReviewAnnotationType(id: ReviewAnnotationTypeId, objectReviewAnnotationOptions: ObjectReviewAnnotationOptions): void;
