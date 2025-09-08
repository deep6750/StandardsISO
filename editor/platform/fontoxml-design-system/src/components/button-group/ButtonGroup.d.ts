import type { FC } from 'react';
import type { FdsIsDisabled, FdsIsFullWidth, FdsItemWithLabelAndIconAndIsDisabled, FdsOnItemClickCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsIsFullWidth}
     *
     * @fontosdk
     */
    isFullWidth?: FdsIsFullWidth;
    /**
     * {@inheritDoc ../../types#FdsItemWithLabelAndIconAndIsDisabled}
     *
     * @fontosdk
     */
    items: FdsItemWithLabelAndIconAndIsDisabled[];
    /**
     * {@inheritDoc ../../types#FdsOnItemClickCallback}
     *
     * @fontosdk
     */
    onItemClick: FdsOnItemClickCallback;
    /**
     * {@inheritDoc ../../types#FdsSelectedItem}
     *
     * @fontosdk
     */
    selectedItem?: FdsItemWithLabelAndIconAndIsDisabled;
};
/**
 * @remarks
 * A group of buttons. A buttons presented in a ButtonGroup can be selected, which
 * will cause this button to be selected. Only one of the buttons can be selected
 * at a time.
 *
 * Keyboard behavior:
 *
 * - Enter: call the onItemClick prop of the focused button.
 *
 * @see {@link fds-playground/button-group}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ButtonGroup: FC<Props>;
export default ButtonGroup;
