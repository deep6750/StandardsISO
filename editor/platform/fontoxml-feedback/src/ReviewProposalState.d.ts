/**
 * @fontosdk importable
 */
declare enum ReviewProposalState {
    /**
     * @remarks
     * The state returned for annotations that are not a proposal. These annotations
     * lack a metadata.proposedChange field.
     *
     * @fontosdk
     */
    NOT_APPLICABLE = "PROPOSAL_STATE_NOT_APPLICABLE",
    /**
     * @remarks
     * The state returned for proposals that can be merged. This reflects a state in
     * which the merge button is enabled.
     *
     * @fontosdk
     */
    ENABLED = "PROPOSAL_STATE_ENABLED",
    /**
     * @remarks
     * The state returned when merging a proposal in progress. This state is only
     * returned when the proposal is merged via the onProposalMerge callback.
     *
     * @fontosdk
     */
    MERGING = "PROPOSAL_STATE_MERGING",
    /**
     * @remarks
     * The state returned when the proposal is merged. This might happen after merging
     * via the onProposalMerge callback or when the proposal has been merged manually.
     *
     * @fontosdk
     */
    MERGED = "PROPOSAL_STATE_MERGED",
    /**
     * @remarks
     * The state returned when the target text in the content does not match the
     * original text. This means that the content has been changed inside the
     * annotation range.
     *
     * @fontosdk
     */
    DISABLED_TEXT_CHANGED = "PROPOSAL_STATE_DISABLED_TEXT_CHANGED",
    /**
     * @remarks
     * The state returned when the target text in the content contains any sort of
     * newlines or block borders.
     *
     * @fontosdk
     */
    DISABLED_TEXT_CONTAINS_NEWLINES = "PROPOSAL_STATE_DISABLED_TEXT_CONTAINS_NEWLINES",
    /**
     * @remarks
     * The state returned when the proposed change contains newlines.
     *
     * @fontosdk
     */
    DISABLED_PROPOSAL_CONTAINS_NEWLINES = "PROPOSAL_STATE_DISABLED_PROPOSAL_CONTAINS_NEWLINES",
    /**
     * @remarks
     * The state returned when the proposal is tombstoned.
     *
     * @fontosdk
     */
    DISABLED_TOMBSTONED = "PROPOSAL_STATE_DISABLED_TOMBSTONED",
    /**
     * @remarks
     * The state returned when merging the proposal would result in an invalid XML
     * document.
     *
     * @fontosdk
     */
    DISABLED_VALIDATION_FAILED = "PROPOSAL_STATE_DISABLED_VALIDATION_FAILED",
    /**
     * @remarks
     * The state returned when the proposal's document has not been loaded (yet).
     *
     * @fontosdk
     */
    DISABLED_DOCUMENT_NOT_LOADED = "PROPOSAL_STATE_DISABLED_DOCUMENT_NOT_LOADED",
    /**
     * @remarks
     * The state returned when the proposal's document is locked.
     *
     * @fontosdk
     */
    DISABLED_DOCUMENT_LOCKED = "PROPOSAL_STATE_DISABLED_DOCUMENT_LOCKED",
    /**
     * @remarks
     * The state returned when the proposal's document is out of sync.
     *
     * @fontosdk
     */
    DISABLED_DOCUMENT_OUT_OF_SYNC = "PROPOSAL_STATE_DISABLED_DOCUMENT_OUT_OF_SYNC",
    /**
     * @remarks
     * The state returned when the proposal's document has any save error.
     *
     * @fontosdk
     */
    DISABLED_DOCUMENT_SAVE_ERROR = "PROPOSAL_STATE_DISABLED_DOCUMENT_SAVE_ERROR",
    /**
     * @remarks
     * The state returned when any content in the proposal's range is for any reason
     * read only.
     *
     * @fontosdk
     */
    DISABLED_CONTENT_READONLY = "PROPOSAL_STATE_DISABLED_CONTENT_READONLY"
}
export default ReviewProposalState;
