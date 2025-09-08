import type { ApplyCssResult, FdsFlexDirection } from '../../../types';
/**
 * @remarks
 * A styling mixin used for styling an element with "display: flex;", while fixing
 * any cross-browser quirks when rendered inside a flexbox context.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param flexDirection - The direction in which to flex the child components. The possible values are:
 *
 *                        - 'column',
 *                        - 'column-reverse',
 *                        - 'row',
 *                        - 'row-reverse'
 *
 * @returns
 */
declare const flex: (flexDirection?: FdsFlexDirection) => ApplyCssResult;
export default flex;
