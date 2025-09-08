import type { ApplyCssResult, FdsFontStackName } from '../../../types';
/**
 * @remarks
 * A styling mixin which sets the "font-family" based on the specified name.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param name -
 *
 * @returns
 */
declare const fontStack: (name: FdsFontStackName) => ApplyCssResult;
export default fontStack;
