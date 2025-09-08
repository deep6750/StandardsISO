import type { FdsConnotation, FdsFormFeedbackByName } from '../../types';
/**
 * @remarks
 * Gets the most severe connotation from the passed formFeedbackByName. Is
 * generally used in combination with {@link Form}, to show a custom aggregated
 * validation message in the highest connotation color.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param formFeedbackByName -
 *
 * @returns The highest connotation name.
 */
declare function getHighestFormFeedbackConnotation(formFeedbackByName: FdsFormFeedbackByName): FdsConnotation;
export default getHighestFormFeedbackConnotation;
