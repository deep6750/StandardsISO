import type { FC, ReactNode } from 'react';
import type { FdsIsFullHeight, FdsOnKeyDownCallback, FdsOnRefCallback } from '../../types';
/**
 * @fontosdk
 */
declare type ModalSize = 'l' | 'm' | 'none' | 's' | 'xs';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * @remarks
     * Specifies the meaning and/or severity of the given context. The possible values
     * are:
     *
     * - 'warning'
     *
     * @fontosdk
     */
    connotation?: 'warning';
    /**
     * {@inheritDoc ../../types#FdsIsFullHeight}
     *
     * @fontosdk
     */
    isFullHeight?: FdsIsFullHeight;
    /**
     * {@inheritDoc ../../types#FdsOnKeyDownCallback}
     *
     * @fontosdk
     */
    onKeyDown?: FdsOnKeyDownCallback;
    /**
     * @remarks
     * The size of the modal, should be determined based on the contents of the modal.
     *
     * The possible values are:
     *
     * - 'xs' Meant for small, text-only modals like warnings or confirmation messages.
     * - 's' Can be used for modals with a little UI in them, like the hyperlink modal.
     * - 'm' Medium sized modal, like the special character browser.
     * - 'l' Use for UI-heavy modals like image- or file browsers with previews.
     * - 'none' The modal fills the entire screen width. Use for modals that need as
     *   much screen estate as possible, like publication previews.
     *
     * @fontosdk
     */
    size?: ModalSize;
};
/**
 * @remarks
 * An overlay covering the entire dimensions of the viewport, often used to input
 * information using a form.
 *
 * A modal is interruptive, since all interaction in the rest of the application is
 * being blocked until the modal is submitted or cancelled. For this reason modals
 * should be used sparingly.
 *
 * Expects a {@link ModalHeader}, {@link ModalBody} and/or {@link ModalFooter}
 * component as direct children.
 *
 * @see {@link fds-playground/modal}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Modal: FC<Props>;
export default Modal;
