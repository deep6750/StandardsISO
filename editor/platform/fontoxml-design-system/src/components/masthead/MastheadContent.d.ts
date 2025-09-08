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
 * The upper container of the {@link Masthead}, generally providing the primary
 * navigation. MastheadContent should at least contain one {@link
 * MastheadTabButtons} component. Optionally it can contain a {@link FontoLogo} or
 * for example a {@link Button} as the first children and/or a {@link
 * MastheadAlignRight} component as the last child.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const MastheadContent: FC<Props>;
export default MastheadContent;
