import type { CvkOptions } from 'fontoxml-families/src/types';
import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Configure the given selector as a mathml container.
 *
 * Mathml containers contain math ml. They are however not the root node.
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
 * Example usage:
 *
 * ```javascript
 * // Configure a situation like this:
 * '<section><mathml-container><math:mathml>...</math:mathml></mathml-container></section>'
 * configureAsMathMlContainer(sxModule, 'self::mathml-container', undefined, 'self::math:mathml');
 * // Or a situation like this:
 * '<section><math:mathml>...</math:mathml></section>'
 * configureAsMathMlContainer(sxModule, 'self::math:mathml', undefined, 'self::math:mathml');
 * ```
 *
 * @fontosdk importable
 *
 * @param sxModule            -
 * @param selector            - The selector that is a mathml container
 * @param markupLabel         -
 * @param mathElementSelector - A selector which should match an (inclusive) descendant containing the
 *                              actual MathML. Defaults to the math element in the MathML namespace.
 * @param options             - Additional options for this mathml container
 */
export default function configureAsMathMlContainer(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string | undefined, mathElementSelector?: XPathTest | XQExpression, options?: CvkOptions): void;
