import type { FC, ReactNode } from 'react';
import type { FdsOnRefCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
};
/**
 * @remarks
 * A layout container which should contain {@link Button} components, handling the
 * horizontal spacing. Should be used as a direct child of a {@link
 * MastheadToolbar} component.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MastheadToolbarButtons: FC<Props>;
export default MastheadToolbarButtons;
