import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkWidget, HierarchicalNumberingWidgetOptions } from './types';
/**
 * @remarks
 * This widget is used to display an ascending range of numbers on consecutive
 * inline elements. This can, for example, be used for numbered list-like
 * structures. This widget uses a different numbering style for each level.
 *
 * By default, the numbering is rest per document, but the
 * `containerSelector` option can set a different scope.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param itemSelector - An {@link XPathTest} or {@link XQExpression} returning
 *                       true for the elements which should be numbered.
 * @param options      - The options for the inline hierarchical numbering widget.
 */
export default function createInlineHierarchicalNumberingWidget(itemSelector: XPathTest | XQExpression, options?: HierarchicalNumberingWidgetOptions): CvkWidget;
