import type { ReactNode } from 'react';
import type { FdsMastheadType } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    autoHide?: boolean;
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * @remarks
     * The type of masthead (styling) to use. One of:
     *
     * - "default"
     * - "dark"
     *
     * Defaults to "default".
     *
     * @fontosdk
     */
    type?: FdsMastheadType;
};
/**
 * @remarks
 * A masthead is referred to as the header of the application, containing the
 * primary navigational elements. Additionally the masthead can provide an easy way
 * to easily access actions which are often used throughout your application.
 *
 * This component serves as the outer container for the masthead, it should contain
 * at least a {@link MastheadContent} component and optionally a {@link
 * MastheadToolbar} component.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Masthead: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default Masthead;
