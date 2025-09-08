import type { FC, ReactNode } from 'react';
import type { FdsFlexValue, FdsOnRefCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsFlexValue}
     *
     * @fontosdk
     */
    flex?: FdsFlexValue;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
};
/**
 * @remarks
 * A layout container which should contain {@link MastheadToolbarButtons}
 * components, handling the horizontal spacing. Should be used as a direct child of
 * a {@link MastheadToolbars} component.
 *
 * When the child {@link MastheadToolbarButtons} components overflow the horizontal
 * size of the MastheadToolbar component, it will also handle the overflow
 * behavior. This will result in a horizontal slider, allowing the user to navigate
 * between sets of buttons using arrow buttons.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MastheadToolbar: FC<Props>;
export default MastheadToolbar;
