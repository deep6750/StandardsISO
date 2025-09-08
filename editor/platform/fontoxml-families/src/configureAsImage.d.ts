import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions, ReferenceFamilyOptions } from './types';
/**
 * @remarks
 * The image family is used for, as its name implies, images.
 *
 * Images are displayed as themselves. If they are wider than the available block
 * with, they are shown scaled.
 *
 * As Fonto doesn't edit images, we define no keyboard flow inside them.
 *
 * Images cannot be deleted by pressing Backspace or Delete.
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
 * This family has a number of additional options which affect how it behaves:
 *
 * - referenceQuery
 *
 * @example
 * ```
 * // Configure HTML images
 * configureAsImage(sxModule, 'self::img', 'image', { referenceQuery: '@src' });
 *
 * // Configure an other kind of image with the url as its text content
 * configureAsImage(sxModule, 'self::img', 'image', { referenceQuery: 'string(.)' });
 * ```
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - CVK and family-specific options
 */
export default function configureAsImage(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CvkOptions & ReferenceFamilyOptions): void;
