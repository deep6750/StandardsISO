import type { ApplyCssResult } from '../../../types';
/**
 * @remarks
 * A styling mixin used for drawing a border on the right of the element in the
 * specified color.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param borderRightColor - The color of the border, can be any valid value for the CSS
 *                           "border-right-color" property.
 * @param borderRightWidth - The width of the border, can be any valid value for the CSS
 *                           "border-right-width" property.
 * @param borderRightStyle - The radius of the border, can be any valid value for the CSS
 *                           "border-right-style" property.
 *
 * @returns
 */
declare const borderRight: (borderRightColor?: string, borderRightWidth?: string, borderRightStyle?: string) => ApplyCssResult;
export default borderRight;
