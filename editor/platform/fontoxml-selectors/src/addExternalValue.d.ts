import type { FontoAttrNode, FontoCommentNode, FontoDocumentNode, FontoElementNode, FontoNode, FontoProcessingInstructionNode, FontoTextNode } from 'fontoxml-dom-utils/src/types';
import type { XQConvertibleValue } from './types';
/**
 * This should not be used directly, but is used to determine the appropriate
 * JavaScript type for {@link addExternalValue}, given the XPath argument type.
 *
 * @fontosdk
 */
declare type ArgumentTypeByXPathType = {
    /**
     * @fontosdk
     */
    'node()': FontoNode;
    /**
     * @fontosdk
     */
    'attribute()': FontoAttrNode;
    /**
     * @fontosdk
     */
    'comment()': FontoCommentNode;
    /**
     * @fontosdk
     */
    'document-node()': FontoDocumentNode;
    /**
     * @fontosdk
     */
    'element()': FontoElementNode;
    /**
     * @fontosdk
     */
    'processing-instruction()': FontoProcessingInstructionNode;
    /**
     * @fontosdk
     */
    'text()': FontoTextNode;
    /**
     * @fontosdk
     */
    'xs:boolean': boolean;
    /**
     * @fontosdk
     */
    'xs:string': string;
    /**
     * @fontosdk
     */
    'xs:numeric': number;
    /**
     * @fontosdk
     */
    'xs:float': number;
    /**
     * @fontosdk
     */
    'xs:double': number;
    /**
     * @fontosdk
     */
    'xs:decimal': number;
    /**
     * @fontosdk
     */
    'xs:integer': number;
};
/**
 * @remarks
 * Provides a way to expose external data to XPath.
 *
 * Calling this function creates both a getter function on the XPath side as well
 * as a setter function on the JavaScript side, which together can be used to pass
 * data from JS to XPath. Updating this data (by calling the setter) will
 * automatically invalidate any observed XPath queries that depend on it.
 *
 * This API can be thought of as registering a map of values. Both getter and
 * setter accept a single key argument to identify the value in the map to use.
 *
 * To ensure the proper conversion of values between XPath and JavaScript, make
 * sure to pass appropriate XPath types for both the key argument as well as the
 * returned values. To ensure efficient lookups, they key argument should always be
 * a single value of an atomizable type, i.e., `xs:string`, `xs:boolean` or any
 * subtype of `xs:numeric` or of `node()`. For the return value, any type can be
 * used that can be converted from JavaScript to an XPath XDM value, in the same
 * way as this happens for return values in {@link registerCustomXPathFunction}.
 *
 * When given a key that does not match one of the values that has been set, the
 * getter returns the `defaultValue`. This is set to `null` by default, which is
 * converted to the empty sequence. Note that not all types allow this value -
 * either set the `returnType` to a type that does, e.g., by adding the `?` suffix,
 * or define a more appropriate `defaultValue` that is allowed by the `returnType`.
 *
 * The setter returns a Promise that resolves when the value has been updated in
 * XPath. This update always happens asynchronously; immediately invoking the
 * getter after calling the setter will return the previous value.
 *
 * To free up memory, the setter can be called with `undefined` as the value to
 * remove the given key from the map. This will cause the getter to return the
 * default value for future requests for that key.
 *
 * To support cases where it is impossible or inconvenient to determine which
 * keys to populate, an optional `resolve` callback may be supplied. This
 * callback will be called when a key is requested that does not match any of
 * the values that have been set. The callback is expected to return a promise
 * resolving to the corresponding value. The XPath function will return the
 * default value until a value for the key is available. When the promise
 * resolves, the external value is updated automatically to the resulting value
 * as if the setter was called, except if the actual setter was called for the
 * same key in the meantime.
 *
 * Multiple calls to the external value XPath function for the same key are
 * automatically deduplicated; no additional calls will be made to the callback
 * for a given key while a previous promise for that key is still pending.
 *
 * It is not allowed for the promise returned by the resolve callback to reject.
 * If you want to implement an error state, catch any errors manually inside of
 * the resolve callback and then fulfil the promise with an appropriate value.
 * One strategy to model a full promise value in XPath is to use a map:
 *
 * - Use `{ state: 'pending' }` as `defaultValue` to represent the loading /
 *   pending state of the promise.
 * - Return `{ state: 'fulfilled', value: ... }` to represent a fulfilled
 *   promise.
 * - Return `{ state: 'rejected', error: ... }` to represent a rejected promise.
 *
 * ```ts
 * addExternalValue(
 *     'http://app',
 *     'get-promise',
 *     'xs:string',
 *     'map(*)',
 *     { state: 'pending' },
 *     async (key: string) => {
 *         try {
 *             const value = await myAsyncFunction(key);
 *             return { state: 'fulfilled', value };
 *         } catch (error) {
 *             return { state: 'rejected', error: error.message };
 *         }
 *      }
 * );
 * ```
 *
 * Such object values will be represented as maps on the XPath side, and you can
 * use the `?` operator to access its properties:
 *
 * ```xquery
 * let $promise := app:my-external-value('my-key')
 * return
 *    if ($promise?state = 'pending') then "..."
 *    else if ($promise?state = 'rejected') then 'ERROR!'
 *    else $promise?value
 * ```
 *
 * As with other APIs that register XPath functions, make sure this is called
 * before using the registered function in any XPath expressions. In particular,
 * when using this in the selectors in a `configureSxModule.js`. A good pattern
 * here is to export the setter from a JavaScript module, and import that module in
 * the `configureSxModule.js`.
 *
 * # Example
 *
 * ```javascript
 * const setMyExternalValue = addExternalValue(
 * 		'http://app',
 * 		'getMyExternalValue',
 * 		'xs:string',
 * 		'xs:string',
 * 		'default-message'
 * );
 *
 * myNotifier.addCallback(() => {
 * 		// The setter is asynchronous and returns a promise to indicate when the value has been updated
 * 		setMyExternalValue('my-key', myManager.getNewValue()).then(() => {
 * 			// The getter will now return the new value
 * 		});
 * });
 *
 * // Wherever you want to use the value
 * const value = evaluateXPathToString(
 * 		'Q{http://app}getMyExternalValue("my-key")',
 * 		null,
 * 		domFacade
 * )
 *
 * // The getter can safely be used in an observed query, which will update when the setter is used
 * const observer = indexManager.observeQueryResults(
 * 		'Q{http://app}getMyExternalValue("my-key")',
 * 		null,
 * 		{ expectedResultType: ReturnTypes.STRING }
 * );
 *
 * // This also works in a React component
 * const value = useXPath(
 * 		'Q{http://app}getMyExternalValue("my-key")',
 * 		null,
 * 		{ expectedResultType: ReturnTypes.STRING }
 * );
 * ```
 *
 * See the {@link fonto-documentation/docs/customize/xpath/xquery-invalidation.xml
 * | Custom XPath/XQuery invalidation guide} for more examples.
 *
 * NOTE: This method does not lend itself to pulling in external data when it is
 * first requested -- instead, it is designed for pushing in external data before a
 * query that uses it is executed.
 *
 * In complex cases where you need to set external data based on XML nodes (e.g.
 * retrieving data from your CMS based on the elements that refer to it in a loaded
 * document) please contact our {@link https://support.fontoxml.com/ | support
 * team}.
 *
 * @fontosdk importable
 *
 * @param namespaceURI - The namespace used to register the getter function in XPath.
 * @param localName    - The local name used to register the getter function in XPath.
 * @param argumentType - The XPath type of the key argument, must be an atomizable type.
 * @param returnType   - The XPath type of the return value.
 * @param defaultValue - The value returned from the getter for keys for which no value has been set.
 * @param resolve      - Optional resolve callback, called when keys are first requested.
 */
export default function addExternalValue<TArg extends keyof ArgumentTypeByXPathType>(namespaceURI: string, localName: string, argumentType: TArg, returnType: string, defaultValue?: XQConvertibleValue, resolve?: (key: ArgumentTypeByXPathType[TArg]) => Promise<XQConvertibleValue>): (key: ArgumentTypeByXPathType[TArg], value: XQConvertibleValue | undefined) => Promise<void>;
export {};
