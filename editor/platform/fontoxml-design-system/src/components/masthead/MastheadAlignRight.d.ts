import type { FC, ReactNode } from 'react';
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
 * An optional layout container which positions itself to the very right edge of
 * the parent component. Generally used for positioning action buttons or drops
 * which should always remain in view. This component should be the last child of
 * {@link MastheadContent} or {@link MastheadToolbars}.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MastheadAlignRight: FC<Props>;
export default MastheadAlignRight;
