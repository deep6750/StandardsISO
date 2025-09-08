import type { ApplyCssResult } from '../../../types';
/**
 * @remarks
 * A styling mixin used for drawing a border on the bottom of the element in the
 * specified color.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param borderBottomColor - The color of the border, can be any valid value for the CSS
 *                            "border-bottom-color" property.
 * @param borderBottomWidth - The width of the border, can be any valid value for the CSS
 *                            "border-bottom-width" property.
 * @param borderBottomStyle - The radius of the border, can be any valid value for the CSS
 *                            "border-bottom-style" property.
 *
 * @returns
 */
declare const borderBottom: (borderBottomColor?: string, borderBottomWidth?: string, borderBottomStyle?: string) => ApplyCssResult;
export default borderBottom;
