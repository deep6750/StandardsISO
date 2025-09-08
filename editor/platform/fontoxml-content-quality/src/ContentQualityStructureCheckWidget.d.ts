import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The id of the document's hierarchy node for which the sheet frame header is
     * configured.
     *
     * The widget visualises the annotations for the traversal root node of this hierarchy node.
     *
     * Used to select annotations in the right document occurrence (in case of reuse).
     *
     * @fontosdk
     */
    hierarchyNodeId: HierarchyNodeId;
};
/**
 * @remarks
 * A widget for Fonto Content Quality annotations. Visualises the annotations pointing
 * to the traversal root node of this hierarchy node.
 *
 * Uses the icon and other visualisation from the Content Quality annotation type configuration.
 *
 * @fontosdk importable
 */
declare const ContentQualityStructureCheckWidget: React.FC<Props>;
export default ContentQualityStructureCheckWidget;
