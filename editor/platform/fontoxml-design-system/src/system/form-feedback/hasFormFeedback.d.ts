import type { FdsFormFeedbackByName } from '../../types';
/**
 * @remarks
 * Checks whether or not any feedback is present in the passed formFeedbackByName.
 * Is generally used in combination with {@link Form}.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param formFeedbackByName -
 *
 * @returns Whether or not any feedback is present.
 */
declare function hasFormFeedback(formFeedbackByName: FdsFormFeedbackByName): boolean;
export default hasFormFeedback;
