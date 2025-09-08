import type { FC } from 'react';
import type { DocumentId, HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { RemoteDocumentState } from 'fontoxml-remote-documents/src/types';
/**
 * @remarks
 * A label indicating the current state of the document (document saving state,
 * document out of sync state, further clarification of the lock status).
 *
 * Read more in the "Configure a (custom) sheet frame header" how to guide.
 *
 * @fontosdk importable
 */
declare const FxSheetFrameHeaderDocumentStateLabel: FC<{
    /**
     * @remarks
     * The (local) document id of the document of the sheet frame node.
     *
     * Used to determine contextual information for the document in which the sheet
     * frame node occurs.
     *
     * @fontosdk
     */
    documentId: DocumentId;
    /**
     * @remarks
     * The id of the document's hierarchy node for which the save button is rendered.
     *
     * @fontosdk
     */
    hierarchyNodeId?: HierarchyNodeId;
    /**
     * @fontosdk
     */
    remoteDocumentState: RemoteDocumentState;
}>;
export default FxSheetFrameHeaderDocumentStateLabel;
