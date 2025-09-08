import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkWidget } from './types';
/**
 * @fontosdk
 */
declare type OrderingByAttributeWidgetOptions = {
    /**
     * An {@link XPathQuery} or {@link XQExpression} which should return a list
     * of nodes containing the possible values.
     *
     * @fontosdk
     */
    allItemsQuery: XPathQuery | XQExpression;
    /**
     * @fontosdk
     */
    attributeNamespaceURI: string | null;
    /**
     * The attributes local name in which the possible values are stored.
     *
     * @fontosdk
     */
    attributeLocalName: string;
    /**
     * An {@link XPathQuery} or {@link XQExpression} which should return the
     * node with the current selected value.
     *
     * @fontosdk
     */
    currentItemQuery: XPathQuery | XQExpression;
    /**
     * This should be one of the
     * [Font Awesome](fonto-documentation/docs/configure/learn-more-about/font-awesome.xml)
     * icons. Do not include the fa- prefix, just use the icon names as-is from
     * the documentation.
     *
     * @fontosdk
     */
    icon: string;
    /**
     * The namespace URI of the attribute.
     *
     * @fontosdk
     */
    namespaceURI: string;
    /**
     * The title of the popover in which the user can select an option.
     *
     * @fontosdk
     */
    popoverTitle?: string;
    /**
     * A message which will be displayed in the tooltip.
     *
     * @fontosdk
     */
    tooltipContent?: string;
};
/**
 * @remarks
 * This widget is used to display a menu in which the user can select a value. The
 * selectable values are determined by the `allItemsQuery` and the
 * `attributeLocaName` options. The currently selected option is determined by the
 * `currentItemQuery`.
 *
 * This widget itself is only visible in the form of an icon, set by the option
 * `icon`. Additionally, the title of the menu can be set with the `popoverTitle`
 * and the tooltip can be set with the `tooltipContent` option.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param options - The options for the ordering by attribute widget.
 */
export default function createOrderingByAttributeWidget(options: OrderingByAttributeWidgetOptions): CvkWidget;
export {};
