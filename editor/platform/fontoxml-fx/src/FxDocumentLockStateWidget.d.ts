import type { FC } from 'react';
import type { DocumentId } from 'fontoxml-documents/src/types';
import type { RemoteDocumentState } from 'fontoxml-remote-documents/src/types';
/**
 * @remarks
 * A widget indicating the lock status, allowing the user to release/acquire the
 * lock by clicking the widget.
 *
 * Read more in the "Configure a (custom) sheet frame header" how to guide.
 *
 * @fontosdk importable
 */
declare const FxDocumentLockStateWidget: FC<{
    /**
     * @remarks
     * The (local) document id of the document of the sheet frame node. Used to
     * determine contextual information for the document in which the sheet frame node
     * occurs.
     *
     * @fontosdk
     */
    documentId: DocumentId;
    /**
     * @fontosdk
     */
    remoteDocumentState: RemoteDocumentState;
}>;
export default FxDocumentLockStateWidget;
