import type { FC, ReactNode } from 'react';
import type { FdsMessage, FdsOnRefCallback, FdsPaddingSize, FdsStateMessageConnotation, FdsVisual } from '../../types';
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
     * @remarks
     * Whether or not to render the visual and message on a single line, defaults to
     * true. When true, paddingSize is defaulted to `{ horizontal: 's' }`, otherwise to `'m'`.
     *
     * @fontosdk
     */
    isSingleLine?: boolean;
    /**
     * {@inheritDoc ../../types#FdsMessage}
     *
     * @fontosdk
     */
    message?: FdsMessage;
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * {@inheritDoc ../../types#FdsVisual}
     *
     * @fontosdk
     */
    visual?: FdsVisual;
};
/**
 * @remarks
 * A compact version of {@link StateMessage}, only rendering a message in {@link
 * Text} and visual (generally {@link Icon}). CompactStateMessage visualizes the
 * current state of a component. Can be rendered in a connotation color, specifying
 * the severity of the message.
 *
 * Each connotation has a default icon, which can be overwritten
 * by passing the `visual` prop.
 *
 * CompactStateMessage is suited for use within relatively small areas, such as a
 * {@link Drop}. Just like {@link StateMessage}, CompactStateMessage is used as an
 * interruptive message, meaning that the corresponding content is hidden and
 * CompactStateMessage is showed instead.
 *
 * If the message should not be interruptive, consider using a {@link Toast}
 * instead.
 *
 * When displaying a message in a smaller area such as a {@link Sidebar} or {@link
 * Modal}, consider using {@link StateMessage} instead.
 *
 * @see {@link fds-playground/compact-state-message}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const CompactStateMessage: FC<Props>;
export default CompactStateMessage;
