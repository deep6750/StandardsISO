import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * The ‘placeholder’ family is used for block level elements that reserve some space
 * for upcoming content.
 *
 * Placeholders have no content, as it's only reserving space for content that
 * is still to come.
 *
 * Placeholders can be deleted by pressing Backspace or Delete.
 *
 * The following visualization options configure special behaviour:
 *
 * - heading
 * - description
 * - icon
 * - actionOperationName
 *
 * Placeholders will define a default Font Awesome's 'square-dashed' icon if none
 * is provided through configuration.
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
 * @param sxModule    The sxModule to use for configuring the elements.
 * @param selector    The selector for elements on which to apply the configuration.
 * @param markupLabel The markup label for the configured elements.
 * @param options     The configuration options.
 */
export default function configureAsPlaceholder(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CvkOptions): void;
