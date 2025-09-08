import type { FC, ReactNode } from 'react';
import type { FdsFlexValue, FdsOnChangeCallback, FdsSpaceVerticalSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsFlexValue}
     *
     * @fontosdk
     */
    flex?: FdsFlexValue;
    /**
     * @remarks
     * The content to render in the header.
     *
     * @fontosdk
     */
    headerContent?: ReactNode;
    /**
     * @remarks
     * Whether or not the inlay is currently collapsed.
     *
     * @fontosdk
     */
    isCollapsed: boolean;
    /**
     * {@inheritDoc ../../types#FdsOnChangeCallback}
     *
     * @fontosdk
     */
    onChange: FdsOnChangeCallback;
    /**
     * {@inheritDoc ../../types#FdsSpaceVerticalSize}
     *
     * @fontosdk
     */
    spaceVerticalSize?: FdsSpaceVerticalSize;
};
/**
 * @remarks
 * A CollapsibleInlay creates a white background with a border around it. This can
 * be used to group certain components visually. For example when designing a form,
 * an {@link Inlay} can be used inside a {@link FormRow} to group certain fields of
 * the form together visually.
 *
 * Additionally a CollapsibleInlay allows the user to collapse content of the inlay
 * by clicking its header, showing an animation while collapsing or expanding. If
 * collapsing the {@link Inlay} isn't needed, you can use a regular {@link Inlay}
 * instead of a CollapsibleInlay.
 *
 * @see {@link fds-playground/collapsible-inlay}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const CollapsibleInlay: FC<Props>;
export default CollapsibleInlay;
