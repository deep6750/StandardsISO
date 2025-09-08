import type { FC, ReactNode } from 'react';
/**
 * @remarks
 * The area in the middle of the sheet frame header. It stretches to the available
 * width (using flex 1). When embedded mode is true, it no longer stretches (flex =
 * none).
 *
 * @fontosdk importable
 */
declare const FxSheetFrameHeaderInfoArea: FC<{
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * @remarks
     * The system name of the product in which the sheet frame (header) is being
     * rendered. Used to alter the look'n'feel of certain parts and/or to disable
     * certain parts in certain contexts. For example, in context of the review product
     * the content is read-only. So the lock widget, save widget and contextual
     * operations are not used there.
     *
     * Can be one of either:
     *
     * - "editor"
     * - "review"
     * - "history"
     *
     * @fontosdk
     */
    productContext: 'editor' | 'history' | 'review';
}>;
export default FxSheetFrameHeaderInfoArea;
