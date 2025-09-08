import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * The out of order structure family is used to display elements in a separate area
 * at the bottom of a sheet frame.
 *
 * Out of order structures are displayed as a gray area at the bottom of the sheet
 * frame. Visualizing a clear distinction between the main content and the out of
 * order structure.
 *
 * Structures don’t affect keyboard flow. Empty structures will be removed
 * automatically. A structure carries no semantic meaning and is also not
 * splittable by pressing Enter. Often, structure elements cannot contain text. A
 * `defaultTextContainer` should then be configured to be automatically inserted as
 * soon as the author starts typing in it.
 *
 * Use this family to visually distinguish an element from the rest of the content
 * when for example it has a vastly different user experience or is disconnected
 * from the content itself while still being relevant. When configuring elements to
 * use this family, make sure to include a corresponding relatedNodesWidget at the
 * bottom of the sheet frame to ensure that matching nodes are actually shown
 * there.
 *
 * Out of order structures are 'closed' in terms of cursor navigation. They do not
 * allow the cursor to exit nor enter it by pressing the arrow keys or when using
 * operations like {@link set-cursor-to-first-text-position}.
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
export default function configureAsOutOfOrderStructure(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions): void;
