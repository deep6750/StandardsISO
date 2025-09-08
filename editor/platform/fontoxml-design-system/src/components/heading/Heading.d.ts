import type { FC, ReactNode } from 'react';
import type { FdsAlign, FdsColorName, FdsDir, FdsIconName, FdsIsBold, FdsUserSelect } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsAlign}
     *
     * @fontosdk
     */
    align?: FdsAlign;
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsColorName}
     *
     * @fontosdk
     */
    colorName?: FdsColorName;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsIsBold}
     *
     * @fontosdk
     */
    isBold?: FdsIsBold;
    /**
     * @remarks
     * The level of the heading, a higher level renders a visually smaller heading. The
     * possible values are:
     *
     * - '1'
     * - '2'
     * - '3'
     * - '4'
     *
     * @fontosdk
     */
    level: '1' | '2' | '3' | '4';
    /**
     * {@inheritDoc ../../types#FdsUserSelect}
     *
     * @fontosdk
     */
    userSelect?: FdsUserSelect;
};
/**
 * @remarks
 * Heading creates a visually outstanding text with the primary goal of attracting
 * attention. A Heading is visualized significantly larger than the base text size.
 *
 * @see {@link fds-playground/heading}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Heading: FC<Props>;
export default Heading;
