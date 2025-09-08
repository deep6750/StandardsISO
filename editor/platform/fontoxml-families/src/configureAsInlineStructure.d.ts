import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * Use this to group child elements while leaving the group itself invisible.
 *
 * Elements configured as inline structure are not visible in the document
 * themselves. They are, like all ancestors of the elements that contains the
 * cursor, included in the breadcrumb menu.
 *
 * Inline structures don't affect keyboard flow. Empty inline structures will be
 * removed automatically.
 *
 * Use this family for inline elements that are semantically irrelevant for the
 * author and are only used for the grouping of other elements.
 *
 * The following widget areas are available:
 *
 * - inlineBefore
 * - inlineAfter
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsInlineStructure(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions): void;
