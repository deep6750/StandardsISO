import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { EvaluateXPathOptions, XPathQuery, XQConvertibleValue, XQExpression } from './types';
/**
 * @remarks
 * Evaluate any XQuery script to the only string of the result, optionally casting
 * if need-be. You can also use functions defined in XQuery modules. Refer to
 * {@link fonto-documentation/docs/configure/learn-more-about/xquery.xml | the
 * concept page of XQuery}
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
declare function evaluateXPathToString(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue | null, domFacade: IDomFacade, variables?: {
    /**
     * @fontosdk
     */
    [variableName: string]: XQConvertibleValue;
}, options?: EvaluateXPathOptions): string;
export default evaluateXPathToString;
