import type { FC, ReactNode } from 'react';
import type { FdsPaddingSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Specifies the items to render, should return a key/value pair mapping,
     * where the key is a string and the value can be a React Node or a string.
     *
     * @fontosdk
     */
    valueByKey: {
        /**
         * @fontosdk
         */
        [key: string]: ReactNode | string;
    };
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * @remarks
     * The amount of rows which can be displayed vertically before the list starts
     * overflowing, showing a vertical scrollbar.
     *
     * @fontosdk
     */
    scrollLimit?: number;
};
/**
 * @remarks
 * KeyValueList is used to render a list containing rows of a key and value. The
 * width of the key column is adjusted automatically to the width of the largest
 * key, but not larger than 50% of the list's width. Keys beyond that width will be
 * truncated automatically. Values on the other hand will continue over multiple
 * lines.
 *
 * @see {@link fds-playground/key-value-list}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const KeyValueList: FC<Props>;
export default KeyValueList;
