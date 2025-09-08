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
 * Displays the default table toolbar, which contains buttons for working with
 * tables, and its content is dependent on the table definition. Its children as
 * component(s) can be used to extend default table toolbar. In order to get more
 * information how to use it, go to {@link
 * fonto-documentation/docs/configure/masthead/table-toolbar.xml | Configure a
 * table toolbar} .
 *
 * @fontosdk importable
 *
 * @returns
 */
declare const TableToolbar: FC<Props>;
export default TableToolbar;
