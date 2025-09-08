import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * This family is used to express a break element. A break element is an element
 * which introduces a break in an inline context, for example XHTML's `<br />`
 * element.
 *
 * The break element family, by default, does not have any visualization. However,
 * widgeds can be used to add an icon of choice which indicates a break element.
 *
 * The break element is situated inline and can be deleted by by pressing Backspace
 * or Delete once.
 *
 * The break element family should be used for elements which introduce a break
 * inside an inline context.
 *
 * The break element supports, apart from the default options, the `clickOperation`
 * and `doubleClickOperation` options, being the operation which is executed on
 * click or double-click respectively
 *
 * The `inlineBefore` and the `inlineAfter` widget areas are supported.
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsBreakElement(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions): void;
