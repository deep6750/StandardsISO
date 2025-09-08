import type { FontoRange } from 'fontoxml-dom-utils/src/types';
/**
 * @remarks
 * Gets the current range for the given annotation. Returns null if the annotation
 * does not have a range. E.g. when the annotation is targeting the publication or
 * lost its position.
 *
 * Throws an error when:
 *
 * - The annotationId points to an annotation that does not exist.
 * - The document the annotation is on is not loaded.
 *
 * @fontosdk importable
 *
 * @param annotationId - The identifier of the annotation to get the range for.
 * @param context - The feedback context in which the annotation is currently viewed,
 * this changes the document on which the (squiggle) range for the annotation is retrieved.
 *
 * @returns The range an annotation is on, or null if there is no range.
 */
export default function getCurrentRangeForReviewAnnotation(annotationId: string): FontoRange | null;
