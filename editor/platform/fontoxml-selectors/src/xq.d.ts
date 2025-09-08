import type { XPathQuery, XPathTest, XQExpression, XQInterpolateable } from './types';
/**
 * @remarks
 * Convert a single XPath string or an {@link XQExpression} to an `XQExpression`. Use this
 * when you cannot assume whether a variable is a parsed `XQExpression` or just a raw
 * string.
 *
 * Most of the time using the {@link xq} function is more useful, because that overload
 * escapes interpolated values for you automatically.
 *
 * ```ts
 * import readOnlyBlueprint from 'fontoxml-blueprints/src/readOnlyBlueprint';
 * import evaluateXPathToFirstNode from 'fontoxml-selectors/src/evaluateXPathToFirstNode';
 * import xq, { ensureXQExpression } from 'fontoxml-selectors/src/xq';
 *
 * function getBodyNode(
 *    tableNode: FontoNode,
 *    bodyNodeSelector: XPathTest | XQExpression
 * ): FontoNode | null {
 *    // The bodyNodeSelector is like "self::tbody" as a string or an XQExpression.
 *    // Since we are not sure which one it is,
 *    // we create an XQExpression by using ensureXQExpression.
 *    const bodyNodeXQExpression = ensureXQExpression(bodyNodeSelector);
 *
 *    // Now we are sure and we can create another XQExpression to get body node by
 *    // using the xq function.
 *    return evaluateXPathToFirstNode(
 *       xq`child::*[${bodyNodeXQExpression}]`,
 *       tableNode,
 *       readOnlyBlueprint
 *    );
 * }
 *
 * // Then both of the cases below are going to work.
 * // Note: The contextNode is a table node.
 * const bodyNode1 = getBodyNode(contextNode, 'self::tbody');
 * const bodyNode2 = getBodyNode(contextNode, xq`self::tbody`);
 * ```
 *
 * @fontosdk importable
 *
 * @param expression - Either the raw XPath expression, or a pre-parsed XQExpression
 *
 * @returns The XQExpression that reflects the parsed variant of the input
 */
export declare function ensureXQExpression(expression: XPathQuery | XPathTest | XQExpression): XQExpression;
/**
 * @remarks
 * Compose an {@link XQExpression | XQuery expression}. These XQuery expressions can easily be joined with
 * other expressions by interpolating them in the template string. This ensures that strings and other
 * variables that you might inject (interpolate) into your query are automatically escaped.
 *
 * The following things can be interpolated:
 *
 * __Strings:__ these are bound as variables to the query so they cannot cause the
 * query to break. These string interpolations are only valid in places where strings are also valid
 * per XQuery. For example:
 *
 * ```js
 * const nodeName = 'title';
 * const validQuery = xq`self::*[name() = ${nodeName}]`;
 * // Evaluates to:
 * //   self::*[name() = "title"]
 * ```
 *
 * An easy mistake to make is `` xq`self::${nodeName}` ``, which evaluates to `self::"title"` and is invalid.
 *
 * __Numbers:__ these are just mixed into the query. Similar to string interpolation, this is only valid
 * in places where an XQuery expression can contain numbers. For example:
 *
 * ```js
 * const maxCount = 5;
 * const validQuery = xq`self::section[count(child::p) > ${maxCount}]`;
 * // Evaluates to:
 * //   self::section[count(child::p) > 5]
 * ```
 *
 * __Booleans:__ these are replaced with calls to the `true()` and `false()` functions. As you can probably
 * guess by now these interpolations are only valid in places where booleans are valid in XQuery.
 *
 * __Other {@link XQExpression | XQExpressions}:__ These are parsed separately and transplanted into the
 *   query. Only sub expressions that can be parsed separately can be transplanted. Same as all other
 * interpolation, this can only be used in places where sub-expressions are valid in XQuery. For example:
 *
 * ```js
 * const subExpression1 = xq`count(child::*) > 5`;
 * const parentExpression1 = xq`self::section[${subExpression}]`;
 * // Evaluates to:
 * //   self::section[count(child::*) > 5]
 *
 * const subExpression2 = xq`${true}`; // Evaluates itself to: true()
 * const parentExpression2 = xq`${subExpression1} and ${subExpression2}`;
 * // Evaluates to:
 * //   count(child::*) > 5 and true()
 * ```
 *
 * @example
 * ```js
 * configureAsBlock(sxModule, xq`self::p`);
 * evaluateXPathToBoolean(xq`self::p[@class=${myClass}]`, node, blueprint);
 *
 * const myFilter = xq`@class = "abc"`;
 * evaluateXPathToBoolean(xq`self::p and ${myFilter}`, node, blueprint);
 * ```
 *
 * Use the {@link ensureXQExpression} function when you cannot assume whether
 * a variable is a parsed `XQExpression` or just a raw string.
 *
 * @param stringParts        - Array that contains the text of the query.
 * @param interpolatedValues - Arguments that we want to add to the query.
 *
 * @returns Object with the processed query.
 *
 * @fontosdk importable
 */
export default function xq(stringParts: TemplateStringsArray, ...interpolatedValues: XQInterpolateable[]): XQExpression;
export {};
