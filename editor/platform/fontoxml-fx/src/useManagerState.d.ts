import type Notifier from 'fontoxml-utils/src/Notifier';
/**
 * @remarks
 * A React hook that allows your components to use and respond to changes in
 * state that is maintained in a manager.
 *
 * This should be called with a Notifier or an array of Notifiers that indicate
 * when this state changes, and a getter callback that retrieves the state in
 * question. The hook will make sure that the calling component updates when
 * needed and always receives an up-to-date copy of this state.
 *
 * @example
 * ```tsx
 * const selectedElement = useManagerState(
 *    selectionManager.selectionChangeNotifier,
 *    () => selectionManager.getSelectedElement()
 * );
 * ```
 *
 * @fontosdk importable
 *
 * @param notifierOrNotifiers -
 * @param getManagerState     -
 */
export default function useManagerState<S>(notifierOrNotifiers: Notifier | Notifier[], getManagerState: () => S): S;
