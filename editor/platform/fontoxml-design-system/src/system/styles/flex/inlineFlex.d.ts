import type { ApplyCssResult, FdsFlexDirection } from '../../../types';
/**
 * @remarks
 * A styling mixin used for styling an element with "display: inline-flex;",
 * causing a flexbox context in the specified direction.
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
declare const inlineFlex: (flexDirection?: FdsFlexDirection) => ApplyCssResult;
export default inlineFlex;
