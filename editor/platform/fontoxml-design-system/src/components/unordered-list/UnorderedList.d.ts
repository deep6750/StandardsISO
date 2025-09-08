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
 * Serves as a styling container for {@link UnorderedListItem} components,
 * resulting in a bulleted list. UnorderedList should only be used when the order
 * of the items is relevant/important. Otherwise consider using a {@link
 * OrderedList} instead.
 *
 * @see {@link fds-playground/unordered-list}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const UnorderedList: FC<Props>;
export default UnorderedList;
