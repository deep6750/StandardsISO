import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { FontoNode, FontoNodeMutability } from 'fontoxml-dom-utils/src/types';
import type { EvaluateXPathOptions, XPathQuery, XQConvertibleValue, XQExpression } from './types';
/**
 * @remarks
 * Evaluate any XQuery script to the first node in the result. You can also use
 * functions defined in XQuery modules. Refer to {@link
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
declare function evaluateXPathToFirstNode<Mutability extends FontoNodeMutability>(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue<Mutability> | null, domFacade: IDomFacade, variables?: {
    /**
     * @fontosdk
     */
    [variableName: string]: XQConvertibleValue;
}, options?: EvaluateXPathOptions): FontoNode<Mutability> | null;
export default evaluateXPathToFirstNode;
