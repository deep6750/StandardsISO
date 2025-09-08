import type { FC, ReactNode } from 'react';
import type { FdsIsScrollContainer, FdsMaxWidth } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsIsScrollContainer}
     *
     * @fontosdk
     */
    isScrollContainer?: FdsIsScrollContainer;
    /**
     * {@inheritDoc ../../types#FdsMaxWidth}
     *
     * @fontosdk
     */
    maxWidth?: FdsMaxWidth;
};
/**
 * @remarks
 * Creates a white background with a border around it. This can be used to group
 * certain components visually. For example when designing a {@link Form}, an Inlay
 * can be used inside a {@link FormRow} to group certain fields of the form
 * together visually.
 *
 * If you want the user to be able to collapse the Inlay, you can use a {@link
 * CollapsibleInlay} instead of a regular Inlay.
 *
 * @see {@link fds-playground/inlay}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Inlay: FC<Props>;
export default Inlay;
