import type { FC } from 'react';
import type { DocumentId, HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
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
     * @remarks
     * A callback that is called whenever the user clicks on a node in the preview.
     * This node must meet the requirements of the `selector` property.
     *
     * @fontosdk
     *
     * @param selectedNodeId - The node the user has clicked on.
     */
    onSelectedNodeChange?(selectedNodeId: NodeId): void;
    /**
     * @remarks
     * Returns all nodes that can be selected in the preview, starting from the
     * documents first node.
     *
     * For example use `//\*[@id]` to select all nodes with an `id` attribute
     *
     * Note that unlike other "selector" properties, this is actually a query. The name
     * is kept for compatibility.
     *
     * @fontosdk
     */
    selector: XPathQuery | XQExpression;
    /**
     * @remarks
     * The selectedNode will be highlighted (selected) in the preview.
     *
     * @fontosdk
     */
    selectedNodeId?: NodeId;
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
 * Makes a preview of a loaded document in the editor in which a node can be
 * selected. This can also be a preview of a node inside the given document. The
 * preview is less compact styled than the normal document view and will get a
 * scrollbar if the preview is too long.
 *
 * If the document wasn't already opened in the editor, then use the {@link
 * FxDocumentLoader} component to load it for the preview.
 *
 * The selected node in the preview, will also be shown in an information drawer
 * and will be scrolled in to view when the component is mounted.
 *
 * @see {@link FxNodePreview} for a non clickable preview.
 *
 * @fontosdk importable
 */
declare const FxNodePreviewWithLinkSelector: FC<Props>;
export default FxNodePreviewWithLinkSelector;
