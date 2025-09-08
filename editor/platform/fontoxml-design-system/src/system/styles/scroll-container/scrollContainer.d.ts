import type { ApplyCssResult, FdsPaddingSize } from '../../../types';
/**
 * @remarks
 * A styling mixin which creates a scroll container of the element. Renders the
 * scroll container using a specified "paddingSize" and fixes any cross-browser
 * quirks with padding in combination with the "overflow-y" CSS property.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param paddingSize -
 * @param overflowY   - Sets the CSS "overflow-y" property to the specified value. The possible values
 *                      are:
 *
 *                      - 'auto' (default)
 *                      - 'scroll'
 *                      - 'hidden'
 * @param overflowY   - Sets the CSS "overflow-x" property to the specified value. The possible values
 *                      are:
 *
 *                      - 'auto'
 *                      - 'scroll'
 *                      - 'hidden' (default)
 *
 * @returns
 */
declare const scrollContainer: (paddingSize?: FdsPaddingSize, overflowY?: 'auto' | 'hidden' | 'scroll', overflowX?: 'auto' | 'hidden' | 'scroll') => ApplyCssResult;
export default scrollContainer;
