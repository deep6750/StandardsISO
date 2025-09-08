import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { BreakableFamilyOptions, CvkOptions } from './types';
/**
 * @remarks
 * If pressing Shift+Enter should create a new line, use this family. Pressing
 * Enter will then split the parent element.
 *
 * Groups are not visible by default. Displaying its children next to each other,
 * without whitelines between them, indicates the group. Use expression: 'compact'
 * to accomplish this.
 *
 * Use the `breakElements` option to set the elements which function as break
 * elements. This is an array of nodeNames
 *
 * The following visualization options are visualized by the group with group with
 * line family:
 *
 * - expression
 * - textAlign
 *
 * Set `withNewlineBreakToken` to true to indicate a newline character should be
 * used to break lines. This will automatically set `whitespace` to `'preserve'`.
 * Alternatively, set `breakElements` to an array of the qualified names of
 * elements that are used to define boundaries between lines inside this element.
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
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsGroupWithLine(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: BreakableFamilyOptions & CvkOptions & {
    /**
     * @fontosdk
     */
    isWhitespacePreformatted?: boolean;
}): void;
