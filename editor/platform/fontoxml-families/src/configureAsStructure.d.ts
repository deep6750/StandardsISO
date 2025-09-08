import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * Structures provide invisible grouping, but do provide context for other
 * elements.
 *
 * Elements configured as structure are not visible in the document themselves.
 * They are, like all ancestors of the elements that contains the cursor, included
 * in the breadcrumb menu.
 *
 * Structures don’t affect keyboard flow. Empty structures will be removed
 * automatically. A structure carries no semantic meaning and is also not
 * splittable by pressing Enter. Often, structure elements cannot contain text. A
 * `defaultTextContainer` should then be configured to be automatically inserted as
 * soon as the author starts typing in it.
 *
 * Use this family for elements that are semantically irrelevant for the author and
 * are only used for the grouping of other elements.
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
 * - isAutoremovableIfEmpty
 * - isRemovableIfEmpty
 *
 * The following visualization options are visualized by this family:
 *
 * - textAlign
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsStructure(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions): void;
