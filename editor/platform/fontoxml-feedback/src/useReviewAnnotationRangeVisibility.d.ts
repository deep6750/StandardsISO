import FeedbackContextType from './FeedbackContextType';
import ReviewRangeVisibility from './ReviewRangeVisibility';
/**
 * @remarks
 * Calculates the range visibility for an annotation. Does this based on the removedness of a range.
 * (Configured using the {@link configureAsRemoved} configureAsRemoved family.)
 *
 * The context that is passed in must be the same context as passed into your card content component as a prop.
 * This makes sure the correct document is used for the calculation (e.g. using the created context document revision id in the created context modal).
 *
 * @fontosdk importable
 *
 * @param  reviewAnnotationId  - The identifier of the annotation to get the range visibility for.
 * @param  context             - The context in which to calculate the range visibility. Pass in the same context as given to your card content component.
 *
 * @returns The range visibility for the annotation.
 */
export default function useReviewAnnotationRangeVisibility(reviewAnnotationId: string, context: FeedbackContextType): ReviewRangeVisibility;
