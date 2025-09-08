import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions, CvkResolveReferenceFunction } from './types';
/**
 * @remarks
 * Configure nodes to include external content via a reference to another node. A
 * single call to this function configures both block and inline visualization of
 * the referencing node. The target node determines the visualization based on
 * where it originally came from.
 *
 * The included content is not editable and selections can not be made.
 *
 * As the included content can not be edited we define no keyboard flow inside
 * them.
 *
 * The family can contain the normal widget areas for the block variant:
 *
 * - blockHeaderLeft
 * - blockHeaderRight
 * - blockBefore
 * - blockAfter
 * - blockFooter
 * - blockOutsideBefore
 * - blockOutsideAfter
 *
 * and for the inline variant:
 *
 * - inlineBefore
 * - inlineAfter
 *
 * If you want to contain these widgets without a frame, try using {@link
 * configureAsInclusion} instead.
 *
 * A clickOperation may be used to execute something on click, like so the
 * doubleClickOperation may be used to excute an operation on double-click.
 *
 * Two examples of when this family is used are DITA conrefs and the
 * [XInclude](https://www.w3.org/TR/xinclude/) schema.”
 *
 * Please refer to the {@link
 * fonto-documentation/docs/customize/content-inclusion.xml | guide of configure
 * inclusions} to learn how to use this family to implement the xinclude element or
 * similar inclusions.
 *
 * The following visualization options are visualized by this family:
 *
 * - backgroundColor
 * - showWhen
 *
 * @example
 * ```
 * configureAsInclusionInFrame(sxModule, selector, markuplabel, {
 *    functionName: 'resolve-dita-conref-child',
 *    namespaceUri: 'http://www.fontoxml.com/functions/dita'
 * }, options);
 *
 * ```
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param resolveReferenceFunction -
 * @param options     - The configuration options.
 */
export default function configureAsInclusionInFrame(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, resolveReferenceFunction: CvkResolveReferenceFunction, options?: CvkOptions): void;
