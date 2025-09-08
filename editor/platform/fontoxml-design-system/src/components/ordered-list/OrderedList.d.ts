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
 * Serves as a styling container for {@link OrderedListItem} components, resulting
 * in a numbered list. OrderedList should only be used when the order of the items
 * is relevant/important. Otherwise consider using a {@link UnorderedList} instead.
 *
 * @see {@link fds-playground/ordered-list}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const OrderedList: FC<Props>;
export default OrderedList;
