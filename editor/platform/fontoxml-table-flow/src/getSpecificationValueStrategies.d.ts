import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { XPathQuery, XQConvertibleValue, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Creates a strategy which reads an attribute value as boolean from a node, using
 * the given XPath query.
 *
 * @fontosdk importable
 *
 * @param valueName  - The name of the field in which to store the value
 * @param xpathQuery - The XPath query to execute
 */
export declare function createGetValueAsBooleanStrategy<K extends string>(valueName: K, xpathQuery: XPathQuery | XQExpression): (context: {
    /**
     * @fontosdk
     */
    node: FontoNode;
    /**
     * @fontosdk
     */
    columnIndex?: number;
    /**
     * @fontosdk
     */
    rowIndex?: number;
}, data: {
    /**
     * @fontosdk
     */
    [name: string]: XQConvertibleValue;
}, blueprint: Blueprint) => {
    [key in K]: boolean;
};
/**
 * @remarks
 * Creates a strategy which reads an attribute value as string from a node, using
 * the given XPath query.
 *
 * @fontosdk importable
 *
 * @param valueName         - The name of the field in which to store the value
 * @param xpathQuery        - The XPath query to execute
 * @param mapAttributeValue - The function to get table specification value by attribute value
 */
export declare function createGetValueAsStringStrategy<K extends string>(valueName: K, xpathQuery: XPathQuery | XQExpression, mapAttributeValue?: (value: string) => string | undefined): (context: {
    /**
     * @fontosdk
     */
    node: FontoNode;
    /**
     * @fontosdk
     */
    columnIndex?: number;
    /**
     * @fontosdk
     */
    rowIndex?: number;
}, data: {
    /**
     * @fontosdk
     */
    [name: string]: XQConvertibleValue;
}, blueprint: Blueprint) => {
    [key in K]: string;
};
/**
 * @remarks
 * Creates a strategy which reads an attribute value as number from a node, using
 * the given XPath query.
 *
 * @fontosdk importable
 *
 * @param valueName  - The name of the field in which to store the value
 * @param xpathQuery - The XPath query to execute
 */
export declare function createGetValueAsNumberStrategy<K extends string>(valueName: K, xpathQuery: XPathQuery | XQExpression): (context: {
    /**
     * @fontosdk
     */
    node: FontoNode;
    /**
     * @fontosdk
     */
    columnIndex?: number;
    /**
     * @fontosdk
     */
    rowIndex?: number;
}, data: {
    /**
     * @fontosdk
     */
    [name: string]: XQConvertibleValue;
}, blueprint: Blueprint) => {
    [key in K]: number;
};
