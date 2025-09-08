import type { IDomFacade } from 'fontoxml-blueprints/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type ReturnTypes from 'fontoxml-selectors/src/ReturnTypes';
import type { XQConvertibleValue } from 'fontoxml-selectors/src/types';
import type Notifier from 'fontoxml-utils/src/Notifier';
/**
 * XPath options accepted by the `observeQueryResults` method on {@link indexManager} and {@link useXPath} alike.
 *
 * @fontosdk importable
 */
export declare type XPathObserverOptions = {
    /**
     * @remarks
     * The result type of the XPath. See {@link ReturnTypes} for more information.
     *
     * Omitting this value is deprecated because the type of the actual return type will then change
     * depending on the result of the query.
     *
     * @fontosdk
     */
    expectedResultType: ReturnTypes;
    /**
     * @remarks
     * The extra variables that can be referenced from within the XPath expression. They are
     * not observed, so if they change you need to re-create the XPath observer.
     *
     * @fontosdk
     */
    variables?: {
        /**
         * @fontosdk
         */
        [s: string]: XQConvertibleValue;
    };
    /**
     * @remarks
     * The current hierarchy node id of the context node to be used
     * by the {@link fonto:current-hierarchy-node-id} XPath function. In the
     * event that a document is rendered at multiple places in the documents
     * hierarchy, this helps Fonto determine which of the copies is currently
     * being seen.
     *
     * @fontosdk
     */
    currentHierarchyNodeId?: HierarchyNodeId;
    /**
     * @remarks
     *
     * By default, the namespaces registered in the {@link NamespaceManager} are
     * used to resolve namespaces in observed queries. If the query will use
     * different prefixes that should resovle to different namespace URIs you can
     * use this namespace resolver to override them.
     *
     * This function will be called with a prefix (the empty string for the default
     * namespace) and should return a string (or null for the null namespace)
     *
     * @fontosdk
     */
    namespaceResolver?(prefix: string): string | null;
};
/**
 * @remarks
 * The result of calling {@link IndexManager#observeQueryResults}. Provides access
 * to the results as well as change notifications.
 *
 * Note: Never edit nodes returned by a query. Always use an operation if you need
 * to modify the DOM.
 *
 * @fontosdk importable
 */
export declare type XPathObserver<ReturnType extends XQConvertibleValue = XQConvertibleValue> = {
    /**
     * @remarks
     * Call to get the new results for the query
     *
     * @fontosdk
     */
    getResults(): ReturnType;
    /**
     * @remarks
     * Add a callback to subscribe to potential changes
     *
     * @fontosdk
     */
    resultsChangedNotifier: Notifier;
    /**
     * @remarks
     * Destroy this observer. Do not forget to also remove any callbacks registered on
     * the notifier.
     *
     * @fontosdk
     */
    stopObservingQueryResults(): void;
};
