import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type ReturnTypes from 'fontoxml-selectors/src/ReturnTypes';
import type { XPathQuery, XQConvertibleValue, XQExpression } from 'fontoxml-selectors/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
import type { XPathObserver, XPathObserverOptions } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link indexManager} instance directly.
 *
 * Provides a way to continuously run XPath queries on the loaded documents in an
 * efficient way.
 *
 * The central method of this class is `observeQueryResults`, which accepts an XPath expression that
 * it will observe.
 *
 * Observed queries will signal possible changes to the results. When the
 * notifier triggers, the results of the query _may_ have changed. Note that re-evaluating the query
 * when the notifier is triggered may yield the same result as before. It may happen that the query
 * has been evaluated differently to yield the same result. However, the results are guaranteed
 * _not_ to have changed if the notifier is _not_ triggered.
 *
 * Note that the notifier will not be triggered before the first call to `getResults` and will not be
 * called a second time before `getResults` is called.
 *
 * For the more specific problem of returning descendants of a node matching a selector, consider
 * using the methods on {@link DescendantIndexManager}, which provide increased performance by
 * imposing some restrictions on the query.
 *
 * ## Example
 *
 * ```javascript
 * import indexManager from 'fontoxml-indices/src/indexManager';
 *
 * const observer = indexManager.observeQueryResults('descendant::fn => count()', documentNode, {
 * 	expectedResultType: ReturnTypes.NUMBER
 * });
 * const removeCallback = observer.resultsChangedNotifier.addCallback(function() {
 * 	console.log('Currently #' + observer.getResults() + ' footnotes present in this document');
 * });
 *
 * function destroy() {
 * 	observer.stopObservingQueryResults();
 * 	removeCallback();
 * }
 *
 * ```
 *
 * ## Performance
 *
 * Due to the nature of this API, it may heavily impact performance when used incorrectly. Please
 * follow these guidelines to prevent this:
 *
 * ### Debouncing
 *
 * The notifier returned by this API will trigger every time the value for getResults _may_
 * change. Calling getResults will evaluate the query immediately.
 *
 * This frequency of updates is not always needed, especially for queries that invalidate on every
 * keystroke. Consider to either make the usage a pull-based system, where another component decides
 * the timing, or use a debounce to limit these updates.
 *
 * ### Dependencies
 *
 * Whether an XML change will cause the resultsChangedNotifier to be fired is determined by the
 * dependencies of the query, as well as the XML changes that were just made.
 *
 * Some queries have more dependencies than others. Take for example the query `./div`. This query
 * will only invalidate when the childNodes of the context node change. Contrast this with the
 * `./descendant::div`, which is invalidated whenever the childNodes of any descendant of the
 * context node change, which is way more often. Even worse is the `.//div` query, which is per spec
 * expanded to `./descendant-or-self::node()/child::div`. The `descendant-or-self::node()` part may
 * be invalidated by _every_ keystroke a user performs, especially when the {@link
 * fonto-documentation/docs/add-ons/fontoxml-track-changes.xml} add-on is enabled.
 *
 * In general, try to limit the dependencies for your query. When in doubt, please use the
 * _Dependencies_ tab in the {@link https://xpath.playground.fontoxml.com/ | XPath plaground.}.
 *
 * The dependency tracking framework is discussed in more detail in the proceedings of XML Prague
 * 2017, Soft validation in an editor environment: {@link
 * https://archive.xmlprague.cz/2017/files/xmlprague-2017-proceedings.pdf#page=31}
 *
 * ### Return type
 *
 * The return type of the `getResults` callback depends on the `options.expectedResultType` parameter.
 *
 * @fontosdk
 */
declare class IndexManager {
    private constructor();
    /**
     * @remarks
     *
     * Notifier which can be used to be notified when all changes for a transaction
     * have been processed.
     *
     * If other indexed values are queried synchronously inside an invalidation
     * callback, performance may suffer when a transaction invalidates multiple values.
     * The recommended way to handle such situations is to collect invalidations and
     * use a timeout or animation frame to schedule querying the updated values,
     * effectively "debouncing" the invalidation signals.
     *
     * However, in some cases this asynchronous approach is not an option. In those
     * cases this notifier may be used as a synchronous point at which all indices have
     * been invalidated as a result of the changes made by some transaction.
     *
     * @fontosdk
     */
    changesProcessedNotifier: Notifier;
    /**
     * @remarks
     *
     * Observe the result of an XPath that resolves to an array
     *
     * @fontosdk
     *
     * @param xquery      - An XPath query which will be observed.
     * @param contextItem - The context node from which the XPath query will be evaluated.
     * @param options     - Extra options for the index and the XPath
     */
    observeQueryResults(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue, options: XPathObserverOptions & {
        /**
         * @fontosdk
         */
        expectedResultType: ReturnTypes.ARRAY;
    }): XPathObserver<XQConvertibleValue[]>;
    /**
     * @remarks
     *
     * Observe the result of an XPath that resolves to a boolean
     *
     * @fontosdk
     *
     * @param xquery      - An XPath query which will be observed.
     * @param contextItem - The context node from which the XPath query will be evaluated.
     * @param options     - Extra options for the index and the XPath
     */
    observeQueryResults(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue, options: XPathObserverOptions & {
        /**
         * @fontosdk
         */
        expectedResultType: ReturnTypes.BOOLEAN;
    }): XPathObserver<boolean>;
    /**
     * @remarks
     *
     * Observe the result of an XPath that resolves to nodes
     *
     * @fontosdk
     *
     * @param xquery      - An XPath query which will be observed.
     * @param contextItem - The context node from which the XPath query will be evaluated.
     * @param options     - Extra options for the index and the XPath
     */
    observeQueryResults(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue, options: XPathObserverOptions & {
        /**
         * @fontosdk
         */
        expectedResultType: ReturnTypes.NODES;
    }): XPathObserver<FontoNode[]>;
    /**
     * @remarks
     *
     * Observe the result of an XPath that resolves to a map
     *
     * @fontosdk
     *
     * @param xquery      - An XPath query which will be observed.
     * @param contextItem - The context node from which the XPath query will be evaluated.
     * @param options     - Extra options for the index and the XPath
     */
    observeQueryResults(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue, options: XPathObserverOptions & {
        /**
         * @fontosdk
         */
        expectedResultType: ReturnTypes.MAP;
    }): XPathObserver<{
        /**
         * @fontosdk
         */
        [key: string]: XQConvertibleValue;
    }>;
    /**
     * @remarks
     *
     * Observe the result of an XPath that resolves to a single string
     *
     * @fontosdk
     *
     * @param xquery      - An XPath query which will be observed.
     * @param contextItem - The context node from which the XPath query will be evaluated.
     * @param options     - Extra options for the index and the XPath
     */
    observeQueryResults(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue, options: XPathObserverOptions & {
        /**
         * @fontosdk
         */
        expectedResultType: ReturnTypes.STRING;
    }): XPathObserver<string>;
    /**
     * @remarks
     *
     * Observe the result of an XPath that resolves to multiple strings
     *
     * @fontosdk
     *
     * @param xquery      - An XPath query which will be observed.
     * @param contextItem - The context node from which the XPath query will be evaluated.
     * @param options     - Extra options for the index and the XPath
     */
    observeQueryResults(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue, options: XPathObserverOptions & {
        /**
         * @fontosdk
         */
        expectedResultType: ReturnTypes.STRINGS;
    }): XPathObserver<string[]>;
    /**
     * @remarks
     *
     * Observe the result of an XPath that resolves to a single node
     *
     * @fontosdk
     *
     * @param xquery      - An XPath query which will be observed.
     * @param contextItem - The context node from which the XPath query will be evaluated.
     * @param options     - Extra options for the index and the XPath
     */
    observeQueryResults(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue, options: XPathObserverOptions & {
        /**
         * @fontosdk
         */
        expectedResultType: ReturnTypes.FIRST_NODE;
    }): XPathObserver<FontoNode | null>;
    /**
     * @remarks
     *
     * Observe the result of an XPath that resolves to whatever the XPath resolved to
     *
     * @fontosdk
     *
     * @param xquery      - An XPath query which will be observed.
     * @param contextItem - The context node from which the XPath query will be evaluated.
     * @param options     - Extra options for the index and the XPath
     */
    observeQueryResults(xquery: XPathQuery | XQExpression, contextItem: XQConvertibleValue, options: XPathObserverOptions & {
        /**
         * @fontosdk
         */
        expectedResultType: ReturnTypes.ALL_RESULTS;
    }): XPathObserver<XQConvertibleValue[]>;
}
/**
 * @remarks
 * Provides a way to continuously run XPath queries on the loaded documents in an
 * efficient way.
 *
 * Please see {@link IndexManager | the class definition} for more information on
 * available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const indexManager: IndexManager;
export default indexManager;
