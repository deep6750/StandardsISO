import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkWidget } from './types';
/**
 * @fontosdk
 */
declare type RelatedNodesQueryWidgetOptions = {
    /**
     * The appearance of the related nodes widget.
     *
     * @fontosdk
     */
    appearance?: 'footnotes' | 'form';
};
/**
 * @remarks
 * This widget is used to display the result of the {@link XPathQuery} or {@link
 * XQExpression} in a widget. The query is evaluated with the source node bound to
 * its context.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param query   - An {@link XPathQuery} or {@link XQExpression}.
 * @param options - The options for the related nodes query widget.
 */
export default function createRelatedNodesQueryWidget(query: XPathQuery | XQExpression, options?: RelatedNodesQueryWidgetOptions): CvkWidget;
export {};
