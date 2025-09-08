import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * This general family provides flexible grouping, for example to support
 * presenting its children more compactly, without whitespace between them.
 *
 * Groups are not visible by default. Displaying its children next to each other,
 * without whitelines between them, indicates the group. Use expression: 'compact'
 * to accomplish this.
 *
 * Groups can be split by pressing Enter.
 *
 * Lists are a common use case for groups.
 *
 * The following visualization options are visualized by the group family:
 *
 * - expression, this can be set to 'compact'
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
 * - isRemovableIfEmpty
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsGroup(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions): void;
