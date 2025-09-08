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
};
/**
 * @remarks
 * A layout container which should contain {@link Button} components, handling the
 * horizontal spacing. Should be used as a direct child of a {@link
 * MastheadContent} component.
 *
 * When the child {@link Button} components overflow the horizontal size of the
 * MastheadTabButtons component, it will also handle the overflow behavior. This
 * will result in a horizontal slider, allowing the user to navigate between
 * buttons using arrow buttons.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MastheadTabButtons: FC<Props>;
export default MastheadTabButtons;
