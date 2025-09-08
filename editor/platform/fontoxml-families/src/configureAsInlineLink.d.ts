import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * Configures a link to a resource.
 *
 * Links are displayed in blue, underlined text. A popover can be configured for an
 * inline link using {@link CvkOptions} to display more information about the link
 * when clicking it, and to provide means to edit it and navigate to its target.
 *
 * Being a variation of inline frame, inline links can’t be split in two and
 * adjacent ones will not merge. Inline links can be deleted by pressing backspace
 * or delete twice: the first keypress selects the link to help the author
 * understand what will happen.
 *
 * Use this family for e.g. links internal to a document, to other documents, and
 * to web addresses.
 *
 * The following visualization options are visualized by this family:
 *
 * - baseline
 * - fontStack
 * - isMonospaced
 *
 * The following widget areas are available:
 *
 * - inlineBefore
 * - inlineAfter
 *
 * ## Example
 *
 * ```javascript
 * // Configure a DITA web reference, using a popover provided by the web
 * // references add-on and an edit operation provided by the DITA add-on.
 * configureAsInlineLink(sxModule, 'self::xref[@format="html"]', 'hyperlink', {
 * 	emptyElementPlaceholderText: 'type the link text',
 * 	popoverComponentName: 'WebReferencePopover',
 * 	popoverData: {
 * 		editOperationName: 'dita-web-reference-edit',
 * 		targetQuery: '@href'
 * 	},
 * });
 * ```
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsInlineLink(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions): void;
