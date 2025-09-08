import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathQuery, XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * Options for configuring outline items using either
 * {@link configureAsStructureViewItem} or
 * {@link configureStructureViewItemProperties}.
 *
 * @fontosdk
 */
export declare type ConfigureAsStructureViewItemOptions = {
    /**
     * A query resolving to a string title representing this selector.
     *
     * @remarks
     * This property is shared between the outline and the content view, so
     * setting it using {@link configureStructureViewItemProperties} or using
     * {@link configureProperties} has the same effect.
     *
     * If this query needs to collect text from one or more nodes, then it is
     * recommended to use {@link
     * docs/editor/api/xpath/fontocurated-text-in-node.xml |
     * curated-text-in-node} or {@link
     * docs/editor/api/xpath/fontocurated-text-in-range.xml |
     * curated-text-in-range}, as these functions take configuration into
     * account.
     *
     * Each outline item displays the title corresponding to the node it
     * represents. Some outline items that correspond to hierarchy nodes may
     * represent two nodes: a reference and its target. For example, a DITA
     * `topicref` and the `topic` it points at. In these cases, the title for
     * the target element will be preferred. If that element is not available,
     * for instance when the target document is not loaded, the title configured
     * for the referencing element (hierarchy source node) will be used as a
     * fallback.
     *
     * @fontosdk
     */
    titleQuery?: XPathQuery | XQExpression;
    /**
     * A query resolving to a string representing the direction of the title
     * representing this item.
     *
     * @remarks
     * This property is shared between the outline and the content view, so
     * setting it using {@link configureStructureViewItemProperties} or using
     * {@link configureProperties} has the same effect.
     *
     * The query should either return "ltr", "rtl", or nothing which defaults to
     * the result of `fonto:direction(.)`.
     *
     * Each outline item displays the title in the direction corresponding to
     * the node it represents. Some outline items that correspond to hierarchy
     * nodes may represent two nodes: a reference and its target. For example, a
     * `topicref` and the `topic` it points at. In these cases, the title and
     * direction for the target element will be preferred. If that element is
     * not available, for instance when the target document is not loaded, the
     * title and direction configured for the referencing element (hierarchy
     * source node) will be used as a fallback.
     *
     * @fontosdk
     */
    titleDirectionQuery?: XQExpression;
    /**
     * The icon of this outline item.
     *
     * @remarks
     * Each outline item displays the icon corresponding to the node it
     * represents. Some outline items that correspond to hierarchy nodes may
     * represent two nodes: a reference and its target. For example, a DITA
     * `topicref` and the `topic` it points at. In these cases, the icon for
     * the target element will be preferred. If that element is not available,
     * for instance when the target document is not loaded, the icon configured
     * for the referencing element (hierarchy source node) will be used as a
     * fallback.
     *
     * Defaults to `undefined` if unspecified in
     * {@link configureAsStructureViewItem}
     *
     * @fontosdk
     */
    icon?: string;
    /**
     * Whether this item is draggable.
     *
     * @remarks
     * If it is, the item can be picked up by holding down the left mouse button
     * and initiating a drag by moving the mouse. This allows the user to move
     * the item to another position in the structure.
     *
     * Some outline items that correspond to hierarchy nodes may represent two
     * nodes: a reference and its target. For example, a DITA `topicref` and the
     * `topic` it points at. In these cases, the item is draggable if either of
     * those nodes is draggable. Therefore, to prevent dragging an item, you
     * should set this to false for both nodes.
     *
     * Please note that drag and drop is only enabled for any outline item if
     * you also set the `enableDragAndDrop` property of the
     * {@link StructureViewConfiguration | structure-view-configuration}
     * configuration value to `true`.
     *
     * Defaults to `true` if unspecified in {@link configureAsStructureViewItem}
     *
     * @fontosdk
     */
    isDraggable?: boolean;
    /**
     * Whether this item is hidden from view.
     *
     * @remarks
     * This can be used to prevent elements that are not useful for the user,
     * such as those that do not contain any editable content, from appearing in
     * the outline, or to create the outline item for a more suitable descendant
     * instead. Setting this value to true will not hide any children of the
     * outline item that are also configured as outline items.
     *
     * The outline item will not be hidden in the following cases:
     *
     * - the item represents a hierarchy node for which the content is not
     *   loaded. In this case, the item is shown in order to display the
     *   corresponding loading or error state.
     * - replacing the outline item with its visible children derived from its
     *   `recursionQuery` would result in multiple top-level items. In this
     *   case, an outline item will be created to serve as the parent of these
     *   items as well as the items representing the hierarchy node's children.
     *   This parent item will only represent the hierarchy source node.
     *
     * Defaults to false if unspecified in {@link configureAsStructureViewItem}.
     *
     * @fontosdk
     */
    isHiddenFromView?: boolean;
    /**
     * The nodes that should be considered the children of this outline item.
     *
     * @remarks
     * Nodes returned by this query are only displayed as outline items if they
     * also have matching {@link configureAsStructureViewItem} configuration.
     * Setting this query to `()` prevents any outline items from being created
     * from the current node's children.
     *
     * Any node returned by this query that represents the content of a
     * different hierarchy node is ignored because that hierarchy node is
     * already rendered as a separate outline item.
     *
     * Nodes returned by this query for which `isHiddenFromView` is set to true
     * are replaced by their child items, as determined by their
     * `recursionQuery` and by applying this process recursively.
     *
     * As we expect this to be used to provide additional outline items for
     * elements that are part of the content, this query is not executed for
     * outline items that represent the hierarchy source node for an unloaded
     * document (such as an item created for a DITA `topicref`). Configuring
     * this query for elements not seen in the content view therefore has no
     * effect.
     *
     * The children of any outline item that represents a document hierarchy
     * node consist of the children determined through this query, followed by
     * those derived from the hierarchy node's own children.
     *
     * Defaults to `child::node()` if unspecified in
     * {@link configureAsStructureViewItem}. This include all child nodes that
     * are also configured as outline items.
     *
     * @fontosdk
     */
    recursionQuery?: XPathQuery | XQExpression;
    /**
     * The operation which should be called when the outline item is clicked on
     * in the outline sidebar.
     *
     * @remarks
     * This operation is called with two parameters: the {@link NodeId} of the
     * node as `contextNodeId` and the {@link HierarchyNodeId} of the hierarchy
     * node related to this outline item as `hierarchyNodeId`. If the
     * clickOperation is set to `null`, the outline item is not clickable.
     *
     * Some outline items that correspond to hierarchy nodes may represent two
     * nodes: a reference and its target. For example, a DITA `topicref` and the
     * `topic` it points at. In these cases, `contextNodeId` represents the node
     * to which this configuration applies. Clicking such an outline item will
     * execute the `clickOperation` for the target if that is loaded, and
     * otherwise fall back to the one set for the referencing element (hierarchy
     * source node).
     *
     * @fontosdk
     */
    clickOperation?: string | null;
    /**
     * The output class to set on this outline item.
     *
     * @remarks
     * As in the content view, this generates a `cv-output-class` attribute on
     * one of the HTML elements representing this item in the outline. This
     * attribute can be used to target custom CSS styles for the item.
     *
     * Using any type of CSS override may break existing styles, and
     * accessibility cannot be guaranteed by Fonto. Changes to Fonto’s inner DOM
     * are not part of the release notes, so take care to retest your
     * customizations on every upgrade and refer to
     * {@link fonto-documentation/docs/get-started/core-user-experience-values.xml | Fonto's core user experience values}.
     *
     * Each outline item uses the output class corresponding to the node it
     * represents. Some outline items that correspond to hierarchy nodes may
     * represent two nodes: a reference and its target. For example, a DITA
     * `topicref` and the `topic` it points at. In these cases, the output class
     * for the target element will be preferred. If that element is not
     * available, for instance when the target document is not loaded, the
     * output class configured for the referencing element (hierarchy source
     * node) will be used as a fallback.
     *
     * @fontosdk
     */
    outputClass?: string;
    /**
     * The priority of the config.
     *
     * @fontosdk
     */
    priority?: number;
};
/**
 * Override properties for elements in the outline.
 *
 * @remarks
 * This can be used alongside {@link configureAsStructureViewItem} much like
 * {@link configureProperties} can be used alongside the CVK families.
 *
 * Make sure that all outline items configured using this function also have a
 * matching {@link configureAsStructureViewItem} configuration.
 *
 * Please refer to {@link fonto-documentation/docs/configure/outline-panel.xml}
 * for a detailed guide and examples showing how to use this API.
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule - The sxModule to use for configuring the elements.
 * @param selector - The selector for elements on which to apply the configuration.
 * @param options  - The configuration options.
 */
export default function configureStructureViewItemProperties(sxModule: SxModule, selector: XPathTest | XQExpression, options: ConfigureAsStructureViewItemOptions): void;
