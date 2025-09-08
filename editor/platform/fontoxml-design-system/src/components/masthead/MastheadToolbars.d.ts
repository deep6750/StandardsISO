import type { FC, ReactNode } from 'react';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * @fontosdk
     */
    paddingHorizontal?: 'l' | 'm' | 's';
};
/**
 * @remarks
 * A layout container which should contain a {@link MastheadToolbar} component as
 * first child and optionally a {@link MastheadAlignRight} component as last child.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MastheadToolbars: FC<Props>;
export default MastheadToolbars;
