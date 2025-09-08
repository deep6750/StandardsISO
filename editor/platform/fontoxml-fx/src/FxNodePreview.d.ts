import type { FC } from 'react';
import type { FdsPaddingSize } from 'fontoxml-design-system/src/types';
import type { DocumentId, HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The document ID of the document to preview.
     *
     * If a {@link hierarchyNodeId} is specified, this defaults to the document loaded
     * under that hierarchy node. If both are set, this must match that document.
     *
     * @fontosdk
     */
    documentId?: DocumentId;
    /**
     * @remarks
     * The hierarchy node id to use when rendering the document or node.
     *
     * Only use this if you know the document is present in the editor AND you
     * need the numbering/visualization to reflect the content exactly as it appears there.
     * If set, the {@link documentId} and {@link traversalRootNodeId} must either be omitted or
     * correspond to the content shown under that hierarchy node in the editor.
     *
     * @fontosdk
     */
    hierarchyNodeId?: HierarchyNodeId | null;
    /**
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * @remarks
     * When provided will show a preview for a single node instead of a full document.
     *
     * If a {@link hierarchyNodeId} is specified, this defaults to the traversalRootNode for that hierarchy node.
     * If both are set this must be a node shown under that hierarchy node.
     * I.e., the closest inclusive ancestor of this node that is a traversalRootNode for
     * some hierarchy node must be the traversalRootNode for the specified hierarchy node.
     *
     * @fontosdk
     */
    traversalRootNodeId?: NodeId;
};
/**
 * @remarks
 * Makes a preview of a loaded document in the editor. This can also be a preview
 * of a node inside the given document. The preview is more compact styled than the
 * normal document view.
 *
 * If the document wasn't already opened in the editor, then use the {@link
 * FxDocumentLoader} component to load it for the preview.
 *
 * @see {@link nodeHighlightManager} for highlighting a node inside the preview.
 * @see {@link FxNodePreviewWithLinkSelector} for a preview in which a node can be selected.
 *
 * @fontosdk importable
 */
declare const FxNodePreview: FC<Props>;
export default FxNodePreview;
