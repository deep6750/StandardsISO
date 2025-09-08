/**
 * @remarks
 * This indicates the reason why the document is considered to be out of sync.
 *
 * Retrieve it through the {@link useRemoteDocumentState} hook.
 *
 * @fontosdk importable
 */
declare enum OutOfSyncReasons {
    NOT_FOUND = "not found",
    ACCESS_FORBIDDEN = "access forbidden",
    CMS_REVISION_CHANGED = "cms revision changed"
}
export default OutOfSyncReasons;
