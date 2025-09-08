import type { ActionGetStateCallback, ActionRunCallback } from './types';
/**
 * @remarks
 * Return this value from the run callback passed to {@link addAction} to cancel
 * the operation.
 *
 * @fontosdk importable
 */
export declare const CANCEL_OPERATION: unique symbol;
/**
 * @remarks
 * Register an action to the set of globally usable actions. Actions change
 * application state, without mutating the DOM.
 *
 * Examples of actions include saving the document, changing UI state, making
 * calls to custom CMS endpoints, etc.
 *
 * The state of operations using an action are not automatically recomputed when
 * data changes. While Fonto does automatically refresh some operation states in
 * some cases, this behavior is subject to change. Therefore, we recommend not
 * relying on this behavior to also recompute the state of custom actions.
 * Instead, developers should make sure to call {@link
 * OperationsManager}#invalidateOperationStatesByStepType whenever the result of
 * the action's getState callback may have changed. For example, an action that
 * uses the selection may invalidate corresponding operation states when the
 * selection changes by subscribing to the selection change notifier. This is
 * usually done in the same install.js that registers the action:
 *
 * ```
 * addAction(
 *     'sendCurrentParagraphToCms',
 *     async function sendParagraph(stepData) {
 *         await someManager.sendDataToCms(stepData.paragraph);
 *         return;
 *     }
 * );
 *
 * // In this case the operation state will be invalidated every time the notifier is triggered.
 * selectionManager.selectionChangeNotifier.addCallback(() => {
 *     operationsManager.invalidateOperationStatesByStepType(
 *         'action',
 *         'sendCurrentParagraphToCms'
 *     );
 * });
 * ```
 *
 * Other examples of actions could be:
 *
 * ```
 * addAction(
 *     'toggleSomething',
 *     function toggle(stepData) {
 *         someManager.toggleFeature(stepData.feature);
 *         return;
 *     },
 *     function getState(stepData) {
 *         return {
 *             // In this case the action can always be executed.
 *             enabled: true,
 *             // The operation is considered as "applied" if the feature is already active.
 *             active: someManager.isFeatureActive(stepData.feature)
 *         };
 *     }
 * );
 *
 * addAction(
 *     'performSomething',
 *     function performSomething(stepData) {
 *         if (!someManager.isAllowedToPerformSomething()) {
 *             // Cancel the operation if the action is not allowed to continue.
 *             return CANCEL_OPERATION;
 *         }
 *         someManager.performSomething();
 *         return;
 *     },
 *     function getState(_stepData) {
 *         // The state can also be returned as a promise.
 *         return Promise.resolve({
 *              enabled: someManager.getSomeValue() !== null,
 *              active: false
 *         });
 *     }
 * );
 * ```
 *
 * There is no need to add a notifier callback in order to invalidate the state of
 * an action. You can trigger the invalidation manually wherever you think it is
 * neccessary or whenever the state might have change. To do so you can use the
 * same code that it is used above:
 *
 * ```
 * operationsManager.invalidateOperationStatesByStepType(
 *     'action',
 *     'toggleSomething'
 * );
 * ```
 *
 * @see {@link addTransform}
 * @see {@link addCustomMutation}
 *
 * @fontosdk importable
 *
 * @param name     - The name of the action. Operations can invoke the action using a step of type
 *                   "action/name".
 * @param run      - Asynchronous callback function which defines the actual behavior of the action.
 *                   Click on the type link to learn more.
 * @param getState - Optional asynchronous callback function which can be implemented to calculate the
 *                   current state of operations using this action. Click on the type link to learn
 *                   more.
 */
declare function addAction<TData extends {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
} = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
}>(name: string, run: ActionRunCallback<TData>, getState?: ActionGetStateCallback<TData>): void;
export default addAction;
