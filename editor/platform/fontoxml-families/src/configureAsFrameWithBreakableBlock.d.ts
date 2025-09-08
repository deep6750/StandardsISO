import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * Use this family for block level elements that apply a semantic connotation to
 * their content, may directly contain text and/or inlines, and can contain break
 * tokens or break elements to delimit blocks within that text.
 *
 * As this family indicates a semantic structure, it is visualized through a border
 * and optionally a background color to delimit the content to which the semantics
 * apply.
 *
 * Elements belonging to this family cannot be split in two by pressing Enter, and
 * two adjacent elements will not be merged into one. Either would defeat the
 * purpose of semantics.
 *
 * Use this family for elements that may directly contain break tokens or break
 * elements as well as text and/or inline elements, but also represent certain
 * semantic units.
 *
 * The following visualization options are visualized by the
 * frameWithBreakableBlock family:
 *
 * - backgroundColor
 * - showWhen
 * - textAlign
 *
 * Set `withNewlineBreakToken` to true to indicate a newline character should be
 * used to break blocks. This will automatically set `whitespace` to `'preserve'`.
 * Alternatively, set `breakElements` to an array of the qualified names of
 * elements that are used to define boundaries between blocks inside this element.
 * Make sure to configure these elements themselves using {@link
 * configureAsBreakElement}. Using break elements has no effect on whitespace
 * handling.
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
 * # Autocapitalization
 *
 * The CVK config variable allowAutocapitalization can be used to enable or disable
 * the autocapitalization inside elements.
 *
 * The valid values are:
 *
 * - true – The autocapitalization is applied in these elements and all children
 *   that are also true or undefined.
 * - false – The autocapitalization is not applied in this element and all children
 *   that are also false or undefined.
 * - undefined – No decision was made for this node, the value for the nearest
 *   ancestor with this setting is used. This is the value by default. If no
 *   element defines the property, autocapitalization will be enabled.
 *
 * This is an example in configureAsFrameWithBreakableBlock of how disable the
 * autocapitalization in code blocks:
 *
 * ```
 * configureAsFrameWithBreakableBlock(sxModule, 'self::programlisting', 'programlisting', {
 *     contextualOperations: [{ name: 'programlisting-unwrap' }],
 *     allowAutocapitalization: false,
 *     isMonospaced: true,
 *     withNewlineBreakToken: true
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
export default function configureAsFrameWithBreakableBlock(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions & {
    /**
     * @fontosdk
     */
    withNewlineBreakToken?: boolean;
    /**
     * @fontosdk
     */
    isWhitespacePreformatted?: boolean;
}): void;
