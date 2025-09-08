import type { AriaRole, FC, ReactNode } from 'react';
import type { FdsConnotation, FdsFontStackName, FdsIconName } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsConnotation}
     *
     * @fontosdk
     */
    connotation?: FdsConnotation;
    /**
     * @remarks
     * The human readable message displayed in the component, displayed inside a {@link
     * Text} component if you use a string. If you want to display inlines (such as a
     * {@link TextLink} component) inside your message. You have to provide the {@link
     * Text} component yourself. In that case, take care to set the colorName and
     * fontStackName prop as appropriate. For the colorName prop, use
     * `toast-${connotation}-color`. For the fontStackName prop, use the value you
     * would have provided to this Toast, or omit it if you want to use the default
     * "interface" font.
     *
     * @see {@link fds-playground/toast}
     *
     * @fontosdk
     */
    content: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsFontStackName}
     *
     * @fontosdk
     */
    fontStackName?: FdsFontStackName;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
};
/**
 * @remarks
 * A message rendered in {@link Text} using a connotation color as its background,
 * specifying the severity of the message.
 *
 * Toast is suited for a short (popup) message which is not interruptive, meaning
 * the corresponding content is still visible while showing the message.
 *
 * If the message should be interruptive, consider using {@link StateMessage} or
 * {@link CompactStateMessage} instead.
 *
 * @see {@link fds-playground/toast}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Toast: FC<Props>;
export default Toast;
