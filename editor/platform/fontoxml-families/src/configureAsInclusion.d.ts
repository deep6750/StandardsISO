import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions, CvkResolveReferenceFunction } from './types';
/**
 * @fontosdk
 */
declare type ConfigureAsInclusionOptions = {
    /**
     * @remarks
     * Whether the inclusion should render as an inline. Setting this
     * value to false renders the inclusion as a block. Omitting this
     * property causes the appearance to be selected automatically based
     * on the family of the parent element. This flag can be used in
     * cases where the referencing node might be inside of a parent that
     * contains mixed blocks and inlines to force either block or inline
     * visualisation.
     *
     * @fontosdk
     */
    isInline?: boolean;
};
/**
 * @remarks
 * Configure nodes to include external content via a reference to another node. A
 * single call to this function configures both block and inline visualization of
 * the referencing node. The target node determines the visualization based on
 * where it originally came from.
 *
 * In cases where the referencing node might be inside of a parent that contains
 * mixed blocks and inline, the `isInline` configuration option as part of the
 * `options` object can be used to force either block or inline visualisation.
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
 * If you want to contain these widgets in a frame, try using {@link
 * configureAsInclusionInFrame} instead.
 *
 * A clickOperation may be used to execute something on click.
 *
 * Two examples of when this family is used are DITA conrefs and the XInclude
 * schema.
 *
 * Please refer to the {@link
 * fonto-documentation/docs/customize/content-inclusion.xml | guide of configure
 * inclusions} to learn how to use this family to implement the xinclude element or
 * similar inclusions.
 *
 * ```javascript
 * configureAsInclusion(sxModule, selector, markuplabel, {
 *    functionName: 'resolve-dita-conref-child',
 *    namespaceUri: 'http://www.fontoxml.com/functions/dita'
 * }, options);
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
export default function configureAsInclusion(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, resolveReferenceFunction: CvkResolveReferenceFunction, options?: ConfigureAsInclusionOptions & CvkOptions): void;
export {};
