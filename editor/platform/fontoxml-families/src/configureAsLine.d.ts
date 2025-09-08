import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * Lines transition from vertical groups to inlines and are intended to contain inlines.
 *
 * Lines are recognizable by their textual content and most of the time being less
 * than a line length long. Optionally, the text can be formatted using a number of
 * visualization options.
 *
 * Like block, with the exception of Shift+Enter being used to split lines.
 * Pressing Enter will split the parent group.
 *
 * Lines are meant for use in contexts that are not multi-line by default, but can
 * be used as such in special cases by pressing Shift+Enter for a line break. Use
 * this family for inline objects which can contain other elements which should be
 * rendered.
 *
 * The following visualization options are visualized by this family:
 *
 * - baseline
 * - case
 * - endDelimiter
 * - fontStack
 * - isMonospaced
 * - lineThroughStyle
 * - overlineStyle
 * - slant
 * - startDelimiter
 * - textAlign
 * - underlineStyle
 * - weight
 *
 * The following widget areas are available:
 *
 * - blockHeaderLeft
 * - blockHeaderRight
 * - blockBefore
 * - blockAfter
 * - blockFooter
 * - blockOutsideBefore
 * - blockOutsideAfter
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsLine(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions): void;
