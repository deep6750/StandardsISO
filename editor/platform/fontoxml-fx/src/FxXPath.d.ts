import type { FC, ReactElement } from 'react';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type ReturnTypes from 'fontoxml-selectors/src/ReturnTypes';
import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Runs the given XPath expression on the given context and observes the result.
 *
 * The result is automatically passed to the children (as a function) prop of this
 * component whenever it changes.
 *
 * See {@link useXPath} if you want a React hook instead of a React component.
 * Note: this component simply uses useXPath internally and renders its children as
 * a function that receives the results from useXPath as an argument.
 *
 * See {@link evaluateXPath} for more information regarding XPath, XPath
 * evaluation, variables and return types.
 *
 * @fontosdk importable
 */
declare const FxXPath: FC<{
    /**
     * @remarks
     * Children as a function function.
     *
     * @fontosdk
     */
    children(results: any): ReactElement;
    /**
     * @remarks
     * The context of the XPath function, usually a node.
     *
     * @fontosdk
     */
    context: FontoNode;
    /**
     * @remarks
     * The XPath expression to evaluate and watch.
     *
     * @fontosdk
     */
    expression: XPathQuery | XQExpression;
    /**
     * @remarks
     * The result type of the XPath. See {@link ReturnTypes} for more
     * information.
     *
     * @fontosdk
     */
    returnType: ReturnTypes;
    /**
     * @remarks
     * Any additional variables to use with the XPath.
     *
     * @fontosdk
     */
    variables?: {
        /**
         * @fontosdk
         */
        [key: string]: any;
    } | null;
}>;
export default FxXPath;
