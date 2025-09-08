import type { XQConvertibleValue, XQDynamicContext } from './types';
/**
 * @remarks
 * Add a custom function for use in XPath expressions and XQuery scripts. This
 * function needs to be annotated using types from the {@link
 * https://www.w3.org/TR/xpath-functions-31/#datatypes | XPath/XQuery Data Model
 * (XDM)}.
 *
 * Note: All item types except function(_) and its subtypes map(_) and array(\*)
 * are currently supported. Refer to the diagram under {@link
 * https://www.w3.org/TR/xpath-functions-31/#datatypes | 1.6.1 Item types} to learn
 * more.
 *
 * Please refer to {@link
 * fonto-documentation/docs/configure/learn-more-about/xpath.xml#id-e55bff83-fb02-d75d-f074-09d2433c17aa
 * | Extensibility} for more details on writing custom XPath functions.
 *
 * @example
 * ```
 * registerCustomXPathFunction(
 *   {
 *     namespaceURI: 'http://www.my-app-namespace',
 *     localName: 'test'
 *   },
 *   ['xs:boolean', 'xs:number*'],
 *   'xs:string?',
 *   function (dynamicContext, aSingleBoolean, anArrayOfNumbers) {
 *     // We should return a string, or null
 *     return aSingleBoolean ? anArrayOfNumbers.length + '' ? null;
 *   });
 *
 *
 * ```
 *
 * @fontosdk importable
 *
 * @param name       - The name of this test. This can have one of two forms: a tuple of a namespaceURI
 *                     and a localname, or a prefixed name. The prefix of a name will be resolved using
 *                     the namespace manager. If this can not be found, a console warning will appear.
 * @param signature  - The signature of the test, as array of strings (e.g.
 *                     `['item()', 'node()?', 'xs:numeric']`)
 * @param returnType - The return type of the test, as sequence type (e.g. 'xs:boolean')
 * @param callback   - The function itself, which gets the dynamicContext and arguments passed
 */
export default function registerCustomXPathFunction(name: string | {
    /**
     * @fontosdk
     */
    namespaceURI: string;
    /**
     * @fontosdk
     */
    localName: string;
}, signature: string[], returnType: string, callback: (dynamicContext: XQDynamicContext, ...functionArgs: XQConvertibleValue[]) => XQConvertibleValue): void;
