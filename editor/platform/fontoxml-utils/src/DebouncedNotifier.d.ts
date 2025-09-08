import Notifier from './Notifier';
/**
 * @remarks
 * Creates a {@link Notifier} that debounces internally.
 *
 * @see {@link Notifier}
 *
 * @fontosdk importable
 */
declare class DebouncedNotifier extends Notifier {
    /**
     * @fontosdk
     *
     * @param delay - The number of milliseconds after the last call to executeCallbacks after which
     *                callbacks are executed.
     */
    constructor(delay?: number);
}
export default DebouncedNotifier;
