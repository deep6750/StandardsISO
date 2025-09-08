import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions, ReferenceFamilyOptions } from './types';
/**
 * @remarks
 * Use this family when images can contain other elements which should be
 * rendered together with the image itself.
 *
 * The meaning that this family indicates is visualized through a border and
 * optionally a background color to delimit the content to which the semantics
 * apply.
 *
 * Elements belonging to this family cannot be split in two by pressing Enter,
 * and two adjacent elements will not be merged into one.
 *
 * Use this family for images which can contain other elements which should be
 * rendered. For example an desc element, which contains a description of the
 * image.
 *
 * The following visualization options are visualized by the group with image in
 * frame family:
 *
 * - backgroundColor
 * - showWhen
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
 * Note that this family supports the `doubleClickOperation` option, being the
 * operation which is executed on double-click.
 *
 * @example
 * ```
 * // Configure HTML images
 * configureAsImageInFrame(sxModule, 'self::img', 'image', { referenceQuery: '@src' });
 *
 * // Configure an other kind of image with the url as its text content
 * configureAsImageInFrame(sxModule, 'self::img', 'image', { referenceQuery: 'string(.)' });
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
export default function configureAsImageInFrame(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CvkOptions & ReferenceFamilyOptions): void;
