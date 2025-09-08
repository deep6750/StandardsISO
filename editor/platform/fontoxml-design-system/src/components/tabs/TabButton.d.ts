import type { FC } from 'react';
import type { FdsIsHighlighted, FdsLabelValue, FdsOnClickCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Whether or not this tab button is active.
     *
     * @fontosdk
     */
    isActive?: boolean;
    /**
     * {@inheritDoc ../../types#FdsIsHighlighted}
     *
     * @fontosdk
     */
    isHighlighted?: FdsIsHighlighted;
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     */
    label: FdsLabelValue;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick: FdsOnClickCallback;
};
/**
 * @remarks
 * Creates a button with a {@link Label} for use within {@link TabButtons}.
 * Optionally visualizes an active state which can be used when the represented tab
 * is visible.
 *
 * @see {@link fds-playground/tab-buttons}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const TabButton: FC<Props>;
export default TabButton;
