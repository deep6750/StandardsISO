import type { AriaRole } from 'react';
import type { FC, ReactNode } from 'react';
import type { FdsFlexValue, FdsMessage, FdsOnRefCallback, FdsPaddingSize, FdsStateMessageConnotation, FdsTitle, FdsVisual } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The call to action component to render, used when displaying a (errored) state
     * that requires a specific action to resolve it. Generally a {@link Button}
     * component with a label describing the action.
     *
     * @fontosdk
     */
    callToAction?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsStateMessageConnotation}
     *
     * @fontosdk
     */
    connotation?: FdsStateMessageConnotation;
    /**
     * {@inheritDoc ../../types#FdsFlexValue}
     *
     * @fontosdk
     */
    flex?: FdsFlexValue;
    /**
     * {@inheritDoc ../../types#FdsMessage}
     *
     * @fontosdk
     */
    message?: FdsMessage;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * {@inheritDoc ../../types#FdsTitle}
     *
     * @fontosdk
     */
    title?: FdsTitle;
    /**
     * @fontosdk
     */
    visual?: FdsVisual;
};
/**
 * @remarks
 * A message rendered in {@link Text}, a {@link Heading} and a visual (generally
 * {@link Icon}). StateMessage visualizes the current state of (a part of) the
 * application. Can be rendered in a connotation color, specifying the severity of
 * the message.
 *
 * Each connotation has a default icon, which can be overwritten
 * by passing the `visual` prop.
 *
 * StateMessage is suited for use in the content of relatively large areas, such as
 * a sidebar or {@link Modal}. StateMessage is used as an interruptive message,
 * meaning that the corresponding content is hidden and StateMessage is showed
 * instead.
 *
 * If the message should not be interruptive, consider using a {@link Toast}
 * instead.
 *
 * When displaying a message in a smaller area such as a {@link Drop}, consider
 * using {@link CompactStateMessage} instead.
 *
 * @see {@link fds-playground/state-message}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const StateMessage: FC<Props>;
export default StateMessage;
