import type { FC } from 'react';
import type { FdsFormFeedbackByName } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsFormFeedbackByName}
     *
     * @fontosdk
     */
    formFeedbackByName?: FdsFormFeedbackByName;
};
/**
 * @remarks
 * Shows an aggregated list of FormFeedback based on the passed formFeedbackByName.
 * Generally this is used in combination with the {@link Form} component, which
 * returns formFeedbackByName from its onChange prop.
 *
 * @see {@link fds-playground/form}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const FormFeedbackMessagesList: FC<Props>;
export default FormFeedbackMessagesList;
