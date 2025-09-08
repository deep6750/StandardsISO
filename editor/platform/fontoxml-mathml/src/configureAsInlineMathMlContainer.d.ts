import type { CvkOptions } from 'fontoxml-families/src/types';
import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Configure the given selector as an inline mathml container.
 *
 * Mathml containers contain math ml. They are however not the root node.
 *
 * Example usage:
 *
 * ```javascript
 * // Configure a situation like this:
 * '<paragraph>This is an equation: <mathml-container><math:mathml>...</math:mathml></mathml-container></paragraph>'
 * configureAsInlineMathMlContainer(sxModule, 'self::mathml-container', undefined, 'self::math:mathml');
 * // Or a situation like this:
 * '<paragraph>This is also an equation: <math:mathml>...</math:mathml></paragraph>'
 * configureAsInlineMathMlContainer(sxModule, 'self::math:mathml', undefined, 'self::math:mathml');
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
export default function configureAsInlineMathMlContainer(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string | undefined, mathElementSelector?: XPathTest | XQExpression, options?: CvkOptions): void;
