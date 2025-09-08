import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkWidget } from './types';
/**
 * @fontosdk
 */
declare type LabelQueryWidgetOptions = {
    /**
     * When passed true, this widget will be suitable for use in inline widget
     * areas.
     *
     * @fontosdk
     */
    inline?: boolean;
    /**
     * If passed, bound to the $styles variable in the xpath. Used for widgets
     * extending this widget.
     *
     * @fontosdk
     */
    styles?: string[];
    /**
     * The {@link XPathQuery} or {@link XQExpression} to evaluate for the
     * prefix.
     *
     * @fontosdk
     */
    prefixQuery?: XPathQuery | XQExpression;
    /**
     * The {@link XPathQuery} or {@link XQExpression} to evaluate for the
     * suffix.
     *
     * @fontosdk
     */
    suffixQuery?: XPathQuery | XQExpression;
    /**
     * The {@link XPathQuery} or {@link XQExpression} to evaluate for the
     * tooltip.
     *
     * @fontosdk
     */
    tooltipQuery?: XPathQuery | XQExpression;
};
/**
 * @remarks
 * This widget is used to display the result of the given {@link XPathQuery}
 * or {@link XQExpression}. The given {@link XPathQuery} or {@link XQExpression}
 * will be evaluated to a string with the source node bound to its context.
 *
 * Use the `inline` option to select whether this widget will be used in an inline
 * widget area.
 *
 * Optionally, you can provide a prefixQuery and a suffixQuery. When set, these
 * queries will be evaluated to strings with the source node bound to their
 * context.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param labelQuery - The {@link XPathQuery} or {@link XQExpression} to evaluate.
 *                     This should evaluate to a string value.
 * @param options    - The options for the label query widget.
 */
export default function createLabelQueryWidget(labelQuery: XPathQuery | XQExpression, options?: LabelQueryWidgetOptions): CvkWidget;
export {};
