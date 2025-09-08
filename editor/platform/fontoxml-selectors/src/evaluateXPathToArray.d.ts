import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { EvaluateXPathOptions, XPathQuery, XQConvertibleValue, XQExpression } from './types';
/**
 * @remarks
 * Resolve to a JSON array using an algorithm inspired by {@link
 * https://www.w3.org/TR/xslt-xquery-serialization-31/#json-output | XQuery
 * serialization to JSON}.
 *
 * The following transformations are used:
 *
 * - XPath arrays (the item created using the `array{...}` or `[...]` syntaxes) are
 *   transformed to JavaScript arrays,
 *
 * - Maps to JavaScript objects, the keys are converted to strings. If this means a
 *   duplicate key occurs, an error is thrown,
 *
 * - Nodes are outputted as nodes,
 *
 * - Numbers, booleans and strings are outputted as their JavaScript counterparts,
 *
 * - Zero length sequences are the null value,
 *
 * - Sequences with a length greater than 1 cause an error.
 *
 * You can also use functions defined in XQuery modules. Refer to {@link
 * fonto-documentation/docs/configure/learn-more-about/xquery.xml | the concept
 * page of XQuery} for details. While XQuery update facility is allowed, mutating
 * existing nodes is not allowed. Use the {@link execute-update-script} operation
 * to mutate the document using XQUF.
 *
 * @fontosdk importable
 *
 * @param xquery                         - The XPath or XQExpression to evaluate
 * @param contextItem                    - The initial context of the query. If context is absent, it
 *                                         is still possible to evaluate some queries, like '1+1', or
 *                                         queries using only variables.
 * @param domFacade                      - The blueprint (or blueprint compatible interface) to use for
 *                                         this query.
 * @param variables                      - Any variables to use for this query. They will be prefixed
 *                                         with a '$' sign See {@link
 *                                         https://github.com/FontoXML/fontoxpath} for more info on
 *                                         this parameter.
 * @param options                        - Additional options that are rarely needed.
 *
 * @returns The result of the query.
 */
declare function evaluateXPathToArray(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue | null, domFacade: IDomFacade, variables?: {
    /**
     * @fontosdk
     */
    [variableName: string]: XQConvertibleValue;
}, options?: EvaluateXPathOptions): XQConvertibleValue[];
export default evaluateXPathToArray;
