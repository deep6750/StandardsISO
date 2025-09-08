import type { FC } from 'react';
import type { FdsColorName, FdsFlexValue, FdsMarginSizeBottom, FdsMarginSizeTop } from '../../types';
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
     * {@inheritDoc ../../types#FdsFlexValue}
     *
     * @fontosdk
     */
    flex?: FdsFlexValue;
    /**
     * {@inheritDoc ../../types#FdsMarginSizeLeft}
     *
     * @fontosdk
     */
    marginSizeTop?: FdsMarginSizeTop;
    /**
     * {@inheritDoc ../../types#FdsMarginSizeRight}
     *
     * @fontosdk
     */
    marginSizeBottom?: FdsMarginSizeBottom;
    /**
     * @remarks
     * The width of the horizontal separation line, can be any valid CSS value for the
     * "width" property.
     *
     * @fontosdk
     */
    size?: number | string;
};
/**
 * @remarks
 * Renders a horizontal separator, used to distinguish content with a line from
 * left to right.
 *
 * @see {@link fds-playground/horizontal-separation-line}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const HorizontalSeparationLine: FC<Props>;
export default HorizontalSeparationLine;
