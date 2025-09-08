/**
 * @remarks
 * Use this to determine where the annotation is rendered.
 * Can be used to differ the visualization of the annotation based on the context.
 *
 * @fontosdk importable
 */
declare enum FeedbackContextType {
    /**
     * @remarks
     * Annotation is displayed in the regular Editor context.
     *
     * @fontosdk
     */
    EDITOR = "CONTEXT_TYPE_EDITOR_SIDEBAR",
    /**
     * @remarks
     * Annotation is displayed in the sharing Editor context.
     *
     * @fontosdk
     */
    EDITOR_SHARING = "CONTEXT_TYPE_EDITOR_SHARING_SIDEBAR",
    /**
     * @remarks
     * Annotation is displayed in the created context.
     *
     * @fontosdk
     */
    CREATED_CONTEXT = "CONTEXT_TYPE_CREATED_CONTEXT_MODAL",
    /**
     * @remarks
     * Annotation is displayed in the resolved context.
     *
     * @fontosdk
     */
    RESOLVED_CONTEXT = "CONTEXT_TYPE_RESOLVED_CONTEXT_MODAL",
    /**
     * @remarks
     * Annotation is displayed in the regular Review context.
     *
     * @fontosdk
     */
    REVIEW = "CONTEXT_TYPE_REVIEW_SIDEBAR",
    /**
     * @remarks
     * Annotation is displayed in the sharing Review context.
     *
     * @fontosdk
     */
    REVIEW_SHARING = "CONTEXT_TYPE_REVIEW_SHARING_SIDEBAR"
}
export default FeedbackContextType;
