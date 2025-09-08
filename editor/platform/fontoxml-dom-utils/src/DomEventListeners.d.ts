/**
 * @remarks
 * Implements a wrapper around the browser's native event handling, which can
 * register any number of events on any number of elements and remove these in one
 * call.
 *
 * This avoids code using events to have to manually keep references to bound
 * functions, and is recommended for all event registration within the Fonto base
 * packages.
 *
 * @fontosdk importable
 */
declare class DomEventListeners {
    /**
     * @fontosdk
     */
    constructor();
    /**
     * @remarks
     * Add an event listener.
     *
     * @fontosdk
     *
     * @param source     - The source of the events (i.e., the object implementing the DOM EventTarget
     *                     interface)
     * @param event      - The type of event to respond to
     * @param listener   - The function receiving the events, called with the Event object as its single
     *                     argument.
     * @param useCapture - Whether to invoke the listener in the capturing (if true) or bubbling (if false)
     *                     phase of event propagation. Some events do not bubble and need this to be set to
     *                     true in order to catch them on an ancestor node.
     *
     * @returns A function that can be called to remove this listener
     */
    add(source: EventTarget, event: string, listener: (event: Event) => void, useCapture?: boolean): () => void;
    /**
     * @remarks
     * Remove all listeners registered through this object from the DOM.
     *
     * @fontosdk
     */
    removeAll(): void;
}
export default DomEventListeners;
