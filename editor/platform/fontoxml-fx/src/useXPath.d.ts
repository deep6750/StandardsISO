import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { XPathObserverOptions } from 'fontoxml-indices/src/types';
import ReturnTypes from 'fontoxml-selectors/src/ReturnTypes';
import type { XPathQuery, XPathTest, XQConvertibleValue, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * A React hook which runs the given XPath expression on the given context and
 * observes the result. Whenever one of the inputs changes or whenever the
 * result of the current inputs change, the result is recomputed and returned.
 *
 * Due to the React rules of hooks, useXPath should never be called
 * conditionally. In situations where the query requires a context item but that
 * item is temporarily not available, the expression can be set to `null` to
 * avoid evaluation and return `null` instead without violating the rules of
 * hooks.
 *
 * @fontosdk importable
 *
 * @param expression - The XPath expression to evaluate.
 * @param context    - The context for the XPath expression.
 * @param options    -
 *
 * @returns The result of the given XPath expression in the given returnType.
 */
declare function useXPath<ReturnType extends XQConvertibleValue = XQConvertibleValue>(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions): ReturnType | null;
/**
 * @remarks
 * Observe an XPath that resolves to a number of results
 * @fontosdk importable
 */
declare function useXPath(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions & {
    /**
     * @fontosdk
     */
    expectedResultType: ReturnTypes.ALL_RESULTS;
}): XQConvertibleValue[];
/**
 * @remarks
 * Observe an XPath that resolves to an array
 * @fontosdk importable
 */
declare function useXPath(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions & {
    /**
     * @fontosdk
     */
    expectedResultType: ReturnTypes.ARRAY;
}): XQConvertibleValue[];
/**
 * @remarks
 * Observe an XPath that resolves to a single boolean
 * @fontosdk importable
 */
declare function useXPath(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions & {
    /**
     * @fontosdk
     */
    expectedResultType: ReturnTypes.BOOLEAN;
}): boolean;
/**
 * @remarks
 * Observe an XPath that resolves to a number of nodes
 * @fontosdk importable
 */
declare function useXPath(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions & {
    /**
     * @fontosdk
     */
    expectedResultType: ReturnTypes.NODES;
}): FontoNode[];
/**
 * @remarks
 * Observe an XPath that resolves to a map
 * @fontosdk importable
 */
declare function useXPath(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions & {
    /**
     * @fontosdk
     */
    expectedResultType: ReturnTypes.MAP;
}): {
    [key: string]: unknown;
};
/**
 * @remarks
 * Observe an XPath that resolves to a single string
 * @fontosdk importable
 */
declare function useXPath(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions & {
    /**
     * @fontosdk
     */
    expectedResultType: ReturnTypes.STRING;
}): string;
/**
 * @remarks
 * Observe an XPath that resolves to a number of strings
 * @fontosdk importable
 */
declare function useXPath(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions & {
    /**
     * @fontosdk
     */
    expectedResultType: ReturnTypes.STRINGS;
}): string[];
/**
 * @remarks
 * Observe an XPath that resolves to a single node
 * @fontosdk importable
 */
declare function useXPath(expression: XPathQuery | XPathTest | XQExpression | null, context: FontoNode | null, options: XPathObserverOptions & {
    /**
     * @fontosdk
     */
    expectedResultType: ReturnTypes.FIRST_NODE;
}): FontoNode | null;
export default useXPath;
