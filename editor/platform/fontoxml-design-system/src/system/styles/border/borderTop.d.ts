import type { ApplyCssResult } from '../../../types';
/**
 * @remarks
 * A styling mixin used for drawing a border on the top of the element in the
 * specified color.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param borderTopColor - The color of the border, can be any valid value for the CSS
 *                         "border-top-color" property.
 * @param borderTopWidth - The width of the border, can be any valid value for the CSS
 *                         "border-top-width" property.
 * @param borderTopStyle - The radius of the border, can be any valid value for the CSS
 *                         "border-top-style" property.
 *
 * @returns
 */
declare const borderTop: (borderTopColor?: string, borderTopWidth?: string, borderTopStyle?: string) => ApplyCssResult;
export default borderTop;
