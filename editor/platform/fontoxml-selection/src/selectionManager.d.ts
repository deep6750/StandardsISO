import type DocumentsHierarchyNode from 'fontoxml-documents/src/DocumentsHierarchyNode';
import type { DocumentId, HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { FontoNode, FontoRange } from 'fontoxml-dom-utils/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link selectionManager} instance directly.
 *
 * Manages the selection by exposing the selected range in various ways. The
 * selection manager also tracks the ID of the document containing the selection
 * (the "focused document"), as well as the hierarchy node ID corresponding to the
 * view containing this selection. This last ID helps to disambiguate cases where
 * the selection could be mapped to multiple views.
 *
 * The focused document is updated automatically whenever an operation changes the
 * selection. If this operation's {@link OperationStepData} also contains a
 * `hierarchyNodeId` property, that hierarchy node becomes the new focused
 * hierarchy node. This focused hierarchy node ID may be adjusted automatically if
 * the selection is not mappable to the corresponding view and ends up in a
 * different view instead.
 *
 * @fontosdk
 */
declare class SelectionManager {
    private constructor();
    /**
     * @remarks
     * The {@link DocumentId} that is currently focused
     *
     * @fontosdk
     */
    focusedDocumentId: DocumentId | null;
    /**
     * @remarks
     * Notifier which can be used to be notified when another document is focused.
     *
     * @fontosdk
     */
    newFocusedDocumentNotifier: Notifier;
    /**
     * @remarks
     * Notifier which can be used to be notified when the selection changes.
     *
     * @fontosdk
     */
    selectionChangeNotifier: Notifier;
    /**
     * @remarks
     * Returns the currently focused hierarchy node, or null if there is no selection.
     *
     * @fontosdk
     */
    getFocusedHierarchyNode(): DocumentsHierarchyNode | null;
    /**
     * @remarks
     * Returns the ID of the current focused hierarchy node, or null if there is none.
     *
     * If there is no selection, this may still return the ID of a focused placeholder.
     *
     * @fontosdk
     */
    getFocusedHierarchyNodeId(): HierarchyNodeId | null;
    /**
     * @remarks
     * Get a clone of the selection range. Remember to detach this range after use.
     *
     * Consider using other methods on the {@link SelectionManager} instead.
     *
     * @fontosdk
     *
     * @returns a clone of the selection range, remember to detach after use!
     */
    cloneSelectionRange(): FontoRange | null;
    /**
     * @remarks
     * If there are some selected cells, this returns;
     * - a cell node, if only one cell is selected;
     * - a row node, if the selected cells are in the same row;
     * - a container node (e.g. thead tbody), if the common ancestor of the selected cells is that container node;
     * - a table defining node, if the common ancestor of the selected cells is the table node.
     * If there is no selected cells, this gets the currently selected element, being the element fully contained in the
     * selection, or the common ancestor of the selection.
     *
     * @fontosdk
     *
     * @returns The selected element, null if there is no selection or the selected element is a document.
     */
    getSelectedElement(): FontoNode | null;
    /**
     * @remarks
     * Test whether Fonto has a selection in any document
     *
     * This is only false when there are zero document loaded
     *
     * @fontosdk
     */
    hasSelection(): boolean;
    /**
     * @remarks
     * Get the common ancestor of the selection in the focused document
     *
     * @fontosdk
     */
    getCommonAncestorContainer(): FontoNode | null;
    /**
     * @remarks
     * Get the start container of the selection in the focused document
     *
     * @fontosdk
     */
    getStartContainer(): FontoNode | null;
    /**
     * @remarks
     * Get the start offset of the selection in the focused document
     *
     * @fontosdk
     */
    getStartOffset(): number;
    /**
     * @remarks
     * Get the end container of the selection in the focused document
     *
     * @fontosdk
     */
    getEndContainer(): FontoNode | null;
    /**
     * @remarks
     * Get the end offset of the selection in the focused document
     *
     * @fontosdk
     */
    getEndOffset(): number;
    /**
     * @remarks
     * Get whether the selection in the focused document is collapsed
     *
     * @fontosdk
     */
    isSelectionCollapsed(): boolean;
}
/**
 * @remarks
 * Manages the selection by exposing the selected range in various ways. The
 * selection manager also tracks the ID of the document containing the selection
 * (the "focused document"), as well as the hierarchy node ID corresponding to the
 * view containing this selection. This last ID helps to disambiguate cases where
 * the selection could be mapped to multiple views.
 *
 * The focused document is updated automatically whenever an operation changes the
 * selection. If this operation's {@link OperationStepData} also contains a
 * `hierarchyNodeId` property, that hierarchy node becomes the new focused
 * hierarchy node. This focused hierarchy node ID may be adjusted automatically if
 * the selection is not mappable to the corresponding view and ends up in a
 * different view instead.
 *
 * Please see {@link SelectionManager | the class definition} for more information
 * on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const selectionManager: SelectionManager;
export default selectionManager;
