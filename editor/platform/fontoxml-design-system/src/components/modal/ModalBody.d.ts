import type { FC, ReactNode } from 'react';
import type { FdsPaddingSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
};
/**
 * @remarks
 * Serves as an arbitrary container for the content of the modal. This container
 * does utilize flexbox behavior, so that it's possible to easily grow content
 * inside a full-height modal.
 *
 * This component expects at least a {@link ModalContent} component and optionally
 * a {@link ModalBodyToolbar} as direct children.
 *
 * Should be used as a direct child of a {@link Modal} component.
 *
 * @see {@link fds-playground/modal}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ModalBody: FC<Props>;
export default ModalBody;
