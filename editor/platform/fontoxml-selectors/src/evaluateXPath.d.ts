import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type ReturnTypes from './ReturnTypes';
import type { EvaluateXPathOptions, XPathQuery, XQConvertibleValue, XQExpression } from './types';
/**
 * @remarks
 * Evaluate any XQuery script. Note that since XQuery is a superset of XPath, any
 * XPath expression is also a valid XQuery script. You can also use functions
 * defined in XQuery modules. Refer to {@link
 * fonto-documentation/docs/configure/learn-more-about/xquery.xml | the concept
 * page of XQuery} for details. While XQuery update facility is allowed, mutating
 * existing nodes is not allowed. Use the {@link execute-update-script} operation
 * to mutate the document using XQUF.
 *
 * @fontosdk importable
 *
 * @param xquery             - The XPath or XQuery to evaluate.
 * @param contextItem        - The initial context of the query. If context is absent, it is still
 *                             possible to evaluate some queries, like '1+1', or queries using only
 *                             variables.
 * @param domFacade          - The blueprint (or blueprint compatible interface) to use for this
 *                             query.
 * @param variables          - Any variables to use for this query. They will be prefixed with a
 *                             '$' sign.
 * @param expectedResultType - The expected result type for the query.
 * @param options            - Additional options that are rarely needed.
 *
 * @returns The result of the query. The type depends on the value of the 'expectedResultType'
 * parameter.
 */
declare function evaluateXPath(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue | null, domFacade: IDomFacade, variables: {
    /**
     * @fontosdk
     */
    [varName: string]: XQConvertibleValue;
} | null, expectedResultType: ReturnTypes, options?: EvaluateXPathOptions): XQConvertibleValue;
export default evaluateXPath;
