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
    marker?: 'circle' | 'disc' | 'square';
};
/**
 * @remarks
 * A bulleted item which should be rendered in a {@link UnorderedList} container.
 *
 * @see {@link fds-playground/unordered-list}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const UnorderedListItem: FC<Props>;
export default UnorderedListItem;
