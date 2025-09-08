import type { DocumentsHierarchy, HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { FontoNode, FontoRange } from 'fontoxml-dom-utils/src/types';
import type { ScrollIntoViewOptions } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link scrollIntoViewManager} instance
 * directly.
 *
 * Provides a way to scroll items into view in the editor and previews.
 *
 * @fontosdk
 */
declare class ScrollIntoViewManager {
    private constructor();
    /**
     * @remarks
     * Scroll the given range (in a loaded document) into view.
     *
     * @fontosdk
     *
     * @param viewName        - Use either 'content-view' to scroll the editor
     *                          or 'content-preview' to scroll a preview.
     * @param sourceRange     - Indicates the part of the document to scroll
     *                          into view.
     * @param options         - Controls how to scroll.
     * @param hierarchyNodeId - Specify which instance to scroll to in case of
     *                          ambiguity.
     */
    scrollSourceRangeIntoView(viewName: string, sourceRange: FontoRange, options?: ScrollIntoViewOptions, hierarchyNodeId?: HierarchyNodeId | null): void;
    /**
     * @remarks
     * Scroll the given node (in a loaded document) into view.
     *
     * @fontosdk
     *
     * @param viewName        - Use either 'content-view' to scroll the editor or 'content-preview'
     *                          to scroll a preview.
     * @param sourceNode      - The node to scroll into view.
     * @param options         - Controls how to scroll.
     * @param hierarchyNodeId - Specify which instance to scroll to in case of ambiguity.
     */
    scrollSourceNodeIntoView(viewName: string, sourceNode: FontoNode, options?: ScrollIntoViewOptions, hierarchyNodeId?: HierarchyNodeId | null): void;
}
/**
 * @remarks
 * Provides a way to scroll items into view in the editor and previews.
 *
 * Please see {@link ScrollIntoViewManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const scrollIntoViewManager: ScrollIntoViewManager;
export default scrollIntoViewManager;
