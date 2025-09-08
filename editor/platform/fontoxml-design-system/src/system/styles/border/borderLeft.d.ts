import type { ApplyCssResult } from '../../../types';
/**
 * @remarks
 * A styling mixin used for drawing a border on the left of the element in the
 * specified color.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param borderLeftColor - The color of the border, can be any valid value for the CSS
 *                          "border-left-color" property.
 * @param borderLeftWidth - The width of the border, can be any valid value for the CSS
 *                          "border-left-width" property.
 * @param borderLeftStyle - The radius of the border, can be any valid value for the CSS
 *                          "border-left-style" property.
 *
 * @returns
 */
declare const borderLeft: (borderLeftColor?: string, borderLeftWidth?: string, borderLeftStyle?: string) => ApplyCssResult;
export default borderLeft;
