import type { ApplyCssResult, FdsBorderRadiusSize, FdsDisableBorderRadiusOnSide } from '../../../types';
/**
 * @remarks
 * A styling mixin used for setting a border radius for the element in the
 * specified size.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param borderRadiusSize          -
 * @param disableBorderRadiusOnSide -
 *
 * @returns
 */
declare function borderRadius(borderRadiusSize?: FdsBorderRadiusSize, disableBorderRadiusOnSide?: FdsDisableBorderRadiusOnSide): ApplyCssResult;
export default borderRadius;
