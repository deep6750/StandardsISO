import type { FC } from 'react';
import type { FdsColorName, FdsMarginSizeLeft, FdsMarginSizeRight } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsColorName}
     *
     * @fontosdk
     */
    colorName?: FdsColorName;
    /**
     * {@inheritDoc ../../types#FdsMarginSizeLeft}
     *
     * @fontosdk
     */
    marginSizeLeft?: FdsMarginSizeLeft;
    /**
     * {@inheritDoc ../../types#FdsMarginSizeRight}
     *
     * @fontosdk
     */
    marginSizeRight?: FdsMarginSizeRight;
    /**
     * @remarks
     * The height of the vertical separation line, can be any valid CSS value for the
     * "height" property.
     *
     * @fontosdk
     */
    size?: number | string;
};
/**
 * @remarks
 * Renders a vertical separator, used to distinguish content with a line from top
 * to bottom.
 *
 * @see {@link fds-playground/vertical-separation-line}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const VerticalSeparationLine: FC<Props>;
export default VerticalSeparationLine;
