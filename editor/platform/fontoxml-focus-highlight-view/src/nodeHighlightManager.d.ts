import Notifier from 'fontoxml-utils/src/Notifier';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link nodeHighlightManager} instance
 * directly.
 *
 * The nodeHighlightManager can be used to highlight nodes on the canvas.
 *
 * Make sure to call one of the styleAs\* methods in an install.js to specify how a
 * highlight should be rendered.
 *
 * @fontosdk
 */
declare class NodeHighlightManager {
    private constructor();
    /**
     * @remarks
     * Set node ids to highlight for the given type. Returns a function that can be
     * used to safely clear the highlight in cases where multiple components control
     * the same highlight type.
     *
     * @fontosdk
     *
     * @param highlightType -
     * @param nodeIds       - Set to null to remove the highlight
     *
     * @returns Call to clear the highlight, unless it has been changed
     */
    setHighlight(highlightType: string, nodeIds: string[] | string | null): () => void;
    /**
     * @remarks
     * Determines whether the given highlight type also applies to all descendants of
     * matching nodes.
     *
     * @fontosdk
     *
     * @param highlightType -
     * @param isRecursive   -
     */
    setRecursive(highlightType: string, isRecursive: boolean): void;
    /**
     * @remarks
     * Use the active highlight style for the given type (solid border)
     *
     * @fontosdk
     *
     * @param highlightType -
     * @param color         - in any valid css notation ('hotpink' / '#ff7700' / 'rgba(0, 128, 255, 0.5)')
     */
    styleAsActiveHighlight(highlightType: string, color: string): void;
    /**
     * @remarks
     * Use the hover highlight style for the given type (dotted border)
     *
     * @fontosdk
     *
     * @param highlightType -
     * @param color         - in any valid css notation ('hotpink' / '#ff7700' / 'rgba(0, 128, 255, 0.5)')
     */
    styleAsHoverHighlight(highlightType: string, color: string): void;
    /**
     * @remarks
     * Use the selection highlight style for the given type (plain background / overlay
     * color)
     *
     * @fontosdk
     *
     * @param highlightType  -
     * @param color          - in any valid css notation ('hotpink' / '#ff7700' / 'rgba(0, 128, 255, 0.5)')
     * @param unfocusedColor - in any valid css notation ('hotpink' / '#ff7700' / 'rgba(0, 128, 255, 0.5)')
     */
    styleAsSelectionHighlight(highlightType: string, color: string, unfocusedColor?: string): void;
}
/**
 * @remarks
 * The nodeHighlightManager can be used to highlight nodes on the canvas.
 *
 * Make sure to call one of the styleAs\* methods in an install.js to specify how a
 * highlight should be rendered.
 *
 * Please see {@link NodeHighlightManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const nodeHighlightManager: NodeHighlightManager;
export default nodeHighlightManager;
