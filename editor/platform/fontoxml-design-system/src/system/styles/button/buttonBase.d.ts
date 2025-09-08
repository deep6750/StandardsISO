import type { ApplyCssResult, FdsBorderRadiusSize, FdsDisableBorderRadiusOnSide, FdsPaddingSizeHorizontal } from '../../../types';
/**
 * @remarks
 * A styling mixin used for creating the basis for a button (like) component.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param isFullWidth               - Whether or not the button should stretch to the available width.
 * @param paddingSizeHorizontal     -
 * @param height                    -
 * @param borderRadiusSize          -
 * @param disableBorderRadiusOnSide -
 *
 * @returns
 */
declare function buttonBase(isFullWidth: boolean, paddingSizeHorizontal?: FdsPaddingSizeHorizontal, height?: string, borderRadiusSize?: FdsBorderRadiusSize, disableBorderRadiusOnSide?: FdsDisableBorderRadiusOnSide): ApplyCssResult;
export default buttonBase;
