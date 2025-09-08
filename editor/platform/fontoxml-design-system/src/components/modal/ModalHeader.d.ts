import type { FC } from 'react';
import type { FdsIconName, FdsTitle, FdsUserSelect } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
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
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsTitle}
     *
     * @fontosdk
     */
    title: FdsTitle;
    /**
     * @remarks
     * The tooltip text for the "X" button with which this modal can be closed.
     *
     * @fontosdk
     */
    closeButtonTooltipContent?: string;
    /**
     * @remarks
     * Wether or not to hide the "X" button to close this modal. Defaults to `false`.
     *
     * @fontosdk
     */
    hideCloseButton?: boolean;
};
/**
 * @remarks
 * Serves as the header of the modal, rendering a {@link Heading} and an optional
 * {@link Icon}. Additionally a connotation prop can be set to specify the severity
 * of the modal. The content of this header should describe the purpose of the
 * modal in a summarized manner.
 *
 * Should be used as a direct child of a {@link Modal} component.
 *
 * @see {@link fds-playground/modal}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ModalHeader: FC<Props>;
export default ModalHeader;
