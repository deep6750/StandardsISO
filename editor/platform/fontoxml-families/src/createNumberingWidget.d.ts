import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkWidget, NumberingWidgetOptions } from './types';
/**
 * @remarks
 * This widget is used to display ascending numbers on consecutive elements. This
 * can, for example, be used for numbered list-like structures.
 *
 * By default, the numbering is rest per document, but the
 * `containerSelector` option can set a different scope.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param itemSelector - An {@link XPathTest} or {@link XQExpression} returning
 *                       true for the elements which should be numbered.
 * @param options      - The options for the numbering widget.
 */
export default function createNumberingWidget(itemSelector: XPathTest | XQExpression, options?: NumberingWidgetOptions): CvkWidget;
