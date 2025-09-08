import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions, ReferenceFamilyOptions } from './types';
/**
 * @remarks
 * Use this family when inline images can contain other elements which should be
 * rendered.
 *
 * Their semantic unity is visualised through a colored border and a background.
 *
 * Just like block frames, inline frames can’t be split in two and adjacent ones
 * will not merge. Inline frames can be deleted by pressing Backspace or Delete
 * twice: the first press selects the frame to help the author understand what will
 * happen.
 *
 * Use this family for inline images which can contain other elements which should
 * be rendered. For example an desc element, which contains a description of the
 * image.
 *
 * The following visualization options are visualized by this family:
 *
 * - backgroundColor
 * - showWhen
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
 * Note that this family supports the `doubleClickOperation` option, being the
 * operation which is executed on double-click.
 *
 * @example
 * ```
 * // Configure HTML images
 * configureAsInlineImageInFrame(sxModule, 'self::img', 'image', { referenceQuery: '@src' });
 *
 * // Configure an other kind of image with the url as its text content
 * configureAsInlineImageInFrame(sxModule, 'self::img', 'image', { referenceQuery: 'string(.)' });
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
export default function configureAsInlineImageInFrame(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CvkOptions & ReferenceFamilyOptions): void;
