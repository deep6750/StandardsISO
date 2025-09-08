import type { ReviewAnnotationType, ReviewAnnotationTypeId } from './types';
/**
 * @remarks
 * Registers a review annotation type for text ranges under the given id. Read more
 * on the API docs for {@link ReviewAnnotationType}.
 *
 * Preferably use the specific targeted annotation registration APIs. Find them at
 * {@link registerTextRangeReviewAnnotationType},{@link
 * registerPublicationReviewAnnotationType} and {@link
 * registerObjectReviewAnnotationType}.
 *
 * @fontosdk importable
 *
 * @param id                   -
 * @param reviewAnnotationType -
 */
export default function registerReviewAnnotationType(id: ReviewAnnotationTypeId, reviewAnnotationType: ReviewAnnotationType): void;
