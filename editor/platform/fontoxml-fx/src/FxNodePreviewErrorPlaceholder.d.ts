import type { FC } from 'react';
import type { FdsOnClickCallback } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * The error to display.
     *
     * @fontosdk
     */
    error: Error;
    /**
     * A callback that is called when the user clicks the reload button.
     *
     * @fontosdk
     */
    retryLoadDocument?: FdsOnClickCallback;
    /**
     * The remote document id of the document that broke. This will be displayed in the error fold-out.
     *
     * @fontosdk
     */
    remoteDocumentId?: RemoteDocumentId;
};
/**
 * @remarks
 * This component is used to display an error message when the document cannot be loaded.
 *
 * @fontosdk importable
 */
declare const FxNodePreviewErrorPlaceholder: FC<Props>;
export default FxNodePreviewErrorPlaceholder;
