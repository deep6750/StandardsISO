import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions, ReferenceFamilyOptions } from './types';
/**
 * @remarks
 * Like an image, but inline.
 *
 * The image is shown within the text of its parent and vertically resized to one
 * line height. The width is scaled.
 *
 * Images can be deleted by pressing Backspace or Delete twice: the first press
 * selects the image to help the author understand what will happen.
 *
 * The following widget areas are available:
 *
 * - inlineBefore
 * - inlineAfter
 *
 * This family has a number of additional options which affect how it behaves:
 *
 * - referenceQuery
 *
 * @example
 * ```
 * // Configure HTML images
 * configureAsInlineImage(sxModule, 'self::img', 'image', { referenceQuery: '@src' });
 *
 * // Configure an other kind of image with the url as its text content
 * configureAsInlineImage(sxModule, 'self::img', 'image', { referenceQuery: 'string(.)' });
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
export default function configureAsInlineImage(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CvkOptions & ReferenceFamilyOptions): void;
