import type { ApplyCssResult } from '../../../types';
/**
 * @remarks
 * A styling mixin used for drawing a border around the element in the specified
 * color.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param borderColor - The color of the border, can be any valid value for the CSS "border-color"
 *                      property.
 * @param borderWidth - The width of the border, can be any valid value for the CSS "border-width"
 *                      property.
 * @param borderStyle - The radius of the border, can be any valid value for the CSS "border-style"
 *                      property.
 *
 * @returns
 */
declare const border: (borderColor?: string, borderWidth?: string, borderStyle?: string) => ApplyCssResult;
export default border;
