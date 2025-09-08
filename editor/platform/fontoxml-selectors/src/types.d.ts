import type { Options } from 'fontoxpath';
import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { FontoElementNode, FontoNode, FontoNodeMutability } from 'fontoxml-dom-utils/src/types';
/**
 * @remarks
 * XPath and XQuery are the preferred way of traversing a DOM in Fonto. Using
 * XQuery, you can easily look up a node, search for an attribute, create an
 * element structure, or compare the textual content of nodes.
 *
 * XPath and XQuery can be tested using the XPath test app, which can be found at
 * {@link https://xpath.playground.fontoxml.com}.
 *
 * See the {@link https://www.w3.org/TR/xpath-31/ | XPath 3.1} and the {@link
 * https://www.w3.org/TR/xquery-31/ | XQuery 3.1} spec for more information.
 *
 * The implementation used by Fonto is open source, it can be found at {@link
 * https://github.com/FontoXML/fontoxpath | the github page}.
 *
 * @example
 * ```xquery
 * 1 + 1
 *
 * ```
 * @example
 * ```xquery
 * declare function local:fingerprint ($node) {
 *   typeswitch ($node)
 *     case element() return name($node)
 *     default return string($node)
 * };
 *
 * for $node in child::node() return local:fingerprint($node)
 *
 * ```
 * @example
 * ```xquery
 * <an-xml-element>{
 * for $node in child::node() return <a-child>{$node}</a-child>
 * }</an-xml-element>
 *
 * ```
 * @example
 * ```xquery
 * (:~
 *  : It is even possible to use XQuery update facility here,
 *  : as long as they only use the copy/modify/return syntax:
 * ~:)
 * for $e in //employee[skill = "Java"]
 * return
 *   copy $je := $e
 *   modify delete node $je/salary
 *   return $je
 *
 * ```
 *
 * @fontosdk importable
 */
export declare type XPathQuery = string;
/**
 * @remarks
 * XPath selectors and XQuery scripts are used throughout the configuration API of
 * Fonto. They are {@link XPathQuery | expressions}, used as a filter.
 *
 * If an XPath query matches a node (like self::element/child, an element with the
 * name element and a child node named child, we say this node 'matches' the
 * 'selector'. The element will be targeted by the configuration using this
 * selector.
 *
 * @example
 * ```xpath
 * self::p
 *
 * ```
 * @example
 * ```xquery
 * (: Note that, while unusual, it is also possible to use XQuery in XPath tests: :)
 * declare namespace x="http://www.w3.org/1999/xhtml";
 *
 * self::x:p and parent::x:div
 * ```
 *
 * @fontosdk importable
 */
export declare type XPathTest = XPathQuery;
/**
 * @remarks
 * JavaScript data types that can be converted to an XPath equivalent.
 *
 * @fontosdk importable
 */
export declare type XQConvertibleValue<Mutability extends FontoNodeMutability = 'immutable'> = FontoNode<Mutability> | XQConvertibleValue<Mutability>[] | boolean | number | string | {
    /**
     * @fontosdk
     */
    [key: string]: XQConvertibleValue<Mutability>;
} | null;
/**
 * @remarks
 * The dynamic context for a custom XPath function.
 *
 * @see {@link registerCustomXPathFunction}
 *
 * @fontosdk importable
 */
export declare type XQDynamicContext = {
    /**
     * @fontosdk
     */
    domFacade: IDomFacade;
};
/**
 * @remarks
 * Rarely needed options for {@link evaluateXPath}.
 *
 * @fontosdk importable
 */
export declare type EvaluateXPathOptions = {
    /**
     * The current hierarchy node id of the context node to be used
     * by the {@link fonto:current-hierarchy-node-id} XPath function.
     *
     * @fontosdk
     */
    currentHierarchyNodeId?: HierarchyNodeId | null;
};
/**
 * @remarks
 * Represents a compiled XQuery expression. This is the result of calling the
 * {@link xq} function or the {@link ensureXQExpression} function.
 *
 * @example
 * ```javascript
 * const subExpression = xq`child::p`;
 * const variablePart = 'a-special-class';
 * const superExpression = xq`self::div[${subExpression} and @class=${variablePart}]`;
 *
 * ```
 *
 * @fontosdk importable
 */
export declare type XQExpression = {
    /**
     * @remarks
     * XQExpression instances should only be created using {@link xq}. This
     * property exists to enforce that. Do not use this in any other way.
     *
     * @fontosdk
     */
    readonly __brand: unique symbol;
};
/**
 * @remarks
 * This is an interpolatable part in an {@link XQExpression | XQuery expression} composition for
 * the {@link xq} function.
 *
 * @fontosdk importable
 */
export declare type XQInterpolateable = XQExpression | boolean | number | string | null;
export {};
