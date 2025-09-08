import type { FC } from 'react';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
/**
 * @remarks
 * An area for use in a sheetframe header. It is empty if the sheetframe this is
 * rendered for is unique within the documents hierarchy (ie. is not reused).
 *
 * If the sheetframe _is_ reused, this area will contain a message stating it is
 * reused followed by two buttons that allows an author to navigate to the other
 * occurrences.
 *
 * @fontosdk importable
 */
declare const FxSheetFrameHeaderReuseArea: FC<{
    /**
     * @remarks
     * The node id of the node that is configured as a sheet frame. This is used to
     * retrieve the contextual information such as operations for this node.
     *
     * @fontosdk
     */
    contextNodeId: NodeId;
    /**
     * @remarks
     * The id of the document's hierarchy node for which the sheet frame header is
     * configured.
     *
     * @fontosdk
     */
    hierarchyNodeId: HierarchyNodeId;
    /**
     * @remarks
     * The system name of the product in which the sheet frame (header) is being
     * rendered. Used to alter the look'n'feel of certain parts and/or to disable
     * certain parts in certain contexts. For example, in context of the review product
     * the content is read-only. So the lock widget, save widget and contextual
     * operations are not used there.
     *
     * Can be one of either:
     *
     * - "editor"
     * - "review"
     * - "history"
     *
     * @fontosdk
     */
    productContext: 'editor' | 'history' | 'review';
}>;
export default FxSheetFrameHeaderReuseArea;
