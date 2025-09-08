import type { FC } from 'react';
import type { FdsIconName, FdsTitle } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Specifies the meaning and/or severity of the given context. The possible values
     * are:
     *
     * - 'error'
     * - 'warning'
     *
     * Omit this prop for the default color.
     *
     * @fontosdk
     */
    connotation?: 'error' | 'warning';
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsTitle}
     *
     * @fontosdk
     */
    title: FdsTitle;
};
/**
 * @remarks
 * Serves as the header of the popover, rendering a {@link Heading} and an optional
 * {@link Icon}. Additionally a connotation prop can be set to specify the severity
 * of the popover. The content of this header should describe the purpose of the
 * popover in a summarized manner.
 *
 * Should be used as a direct child of a {@link Popover} component.
 *
 * @see {@link fds-playground/popover-anchor}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const PopoverHeader: FC<Props>;
export default PopoverHeader;
