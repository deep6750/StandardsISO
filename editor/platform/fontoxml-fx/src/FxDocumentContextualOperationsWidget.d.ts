import type { FC } from 'react';
/**
 * @remarks
 * A contextual operations widget, showing all available {@link ContextualOperation | contextual operations} in a
 * {@link fonto-documentation/docs/configure/context-menu.xml | menu} which can be opened by clicking the widget.
 *
 * Read more in the "Configure a (custom) sheet frame header" how to guide.
 *
 * @fontosdk importable
 */
declare const FxDocumentContextualOperationsWidget: FC<{
    /**
     * @remarks
     * The id of the node for which contextual operations are rendered as menu items.
     *
     * @fontosdk
     */
    contextNodeId: string;
    /**
     * @remarks
     * The hierarchy id of the node for which contextual operations are rendered as
     * menu items.
     *
     * @fontosdk
     */
    hierarchyNodeId: string;
    /**
     * @remarks
     * Whether or not to render the markup label of the given context node as a menu
     * group heading. Defaults to false.
     *
     * @fontosdk
     */
    includeMenuGroupHeading?: boolean;
}>;
export default FxDocumentContextualOperationsWidget;
