import type { FC, ReactNode } from 'react';
import type { FdsJustifyContent, FdsSpaceSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsJustifyContent}
     *
     * @fontosdk
     */
    justifyContent?: FdsJustifyContent;
    /**
     * {@inheritDoc ../../types#FdsSpaceSize}
     *
     * @fontosdk
     */
    spaceSize?: FdsSpaceSize;
};
/**
 * @remarks
 * Serves as an arbitrary container for the toolbar of the modal. Generally this is
 * used as a parent for action buttons or form components which influence the
 * entirety of the modal, for example {@link TabButtons}.
 *
 * Should be used as the first child of a {@link ModalBody} component.
 *
 * @see {@link fds-playground/modal}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ModalBodyToolbar: FC<Props>;
export default ModalBodyToolbar;
