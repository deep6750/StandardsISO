import type { FC } from 'react';
/**
 * @remarks
 * Displays a given error with a certain recovery option inside a bordered and
 * colored background. If error.recovery === RecoveryOption.ACKNOWLEDGEABLE ||
 * error.recovery === RecoveryOption.NONE it is displayed in error connotation
 * colors (red), otherwise warning connotatation colors are used (orange). Displays
 * an {@link TextLink} that executes the appropriate callback based on the
 * error.recovery: RecoveryOption.ACKNOWLEDGEABLE uses onHideLinkClick,
 * RecoveryOption.REFRESHABLE uses onRefreshLinkClick, RecoveryOption.RETRYABLE
 * uses onRetryLinkClick.
 *
 * Useful to display errors inline with form fields or other content.
 *
 * @fontosdk importable
 */
declare const ErrorToast: FC<{
    /**
     * @remarks
     * The error to visualize as an error toast. usually you do not create this object
     * yourself, instead it is injected in one of your custom components by the system
     * automatically, for you to pass along to this component.
     *
     * @fontosdk
     */
    error?: {
        /**
         * @remarks
         * The text to display for the error.
         *
         * @fontosdk
         */
        message: string;
        /**
         * @remarks
         * This indicates how the error can be recovered or acknowledged/hidden. Can be one
         * of: `RecoveryOption.ACKNOWLEDGEABLE`, `RecoveryOption.REFRESHABLE`,
         * `RecoveryOption.RETRYABLE`, `RecoveryOption.NONE`.
         *
         * @see {@link RecoveryOption}
         *
         * @fontosdk
         */
        recovery: string;
    };
    /**
     * @remarks
     * If error.recoveryOption === RecoveryOption.ACKNOWLEDGEABLE, this callback is
     * called when the user clicks the rendered text link. Usually this is set to
     * onReviewAnnotationErrorAcknowledge or onReplyErrorHide.
     *
     * @fontosdk
     */
    onHideLinkClick?(...args: unknown[]): unknown;
    /**
     * @remarks
     * If error.recoveryOption === RecoveryOption.REFRESHABLE, this callback is called
     * when the user clicks the rendered text link. Usually this is set to
     * onReviewAnnotationRefresh or onReplyRefresh.
     *
     * @fontosdk
     */
    onRefreshLinkClick?(...args: unknown[]): unknown;
    /**
     * @remarks
     * If error.recoveryOption === RecoveryOption.RETRYABLE, this callback is called
     * when the user clicks the rendered text link. Usually this is set to whatever was
     * attempted at first that can now be retried, eg: onReviewAnnotationFormSubmit or
     * onReplyFormSubmit.
     *
     * @fontosdk
     */
    onRetryLinkClick?(...args: unknown[]): unknown;
}>;
export default ErrorToast;
