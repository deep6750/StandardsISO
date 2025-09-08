import type { FdsIsDisabled, FdsIsFullWidth, FdsItemWithLabelAndValue, FdsName, FdsOnChangeCallback, FdsOnRefCallback, FdsPlaceholder, FdsTooltipContent, FdsValidateCallback, FdsValue } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The placeholder icon displayed in the button when no value has been selected in
     * the single select yet.
     *
     * @fontosdk
     */
    iconPlaceholder?: string;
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
     * {@inheritDoc ../../types#FdsItemWithLabelAndValue}
     *
     * @fontosdk
     */
    items: FdsItemWithLabelAndValue[];
    /**
     * {@inheritDoc ../../types#FdsName}
     *
     * @fontosdk
     */
    name?: FdsName;
    /**
     * {@inheritDoc ../../types#FdsOnChangeCallback}
     *
     * @fontosdk
     */
    onChange?: FdsOnChangeCallback;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsPlaceholder}
     *
     * @fontosdk
     */
    placeholder?: FdsPlaceholder;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * {@inheritDoc ../../types#FdsValidateCallback}
     *
     * @fontosdk
     */
    validate?: FdsValidateCallback;
    /**
     * {@inheritDoc ../../types#FdsValue}
     *
     * @fontosdk
     */
    value?: FdsValue;
};
/**
 * @remarks
 * A {@link DropAnchor} with an {@link ItemsMenu} inside a {@link Drop}, used for
 * selecting a single item. The selected item is displayed as the label of the
 * {@link Button}.
 *
 * @see {@link fds-playground/single-select}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SingleSelect: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default SingleSelect;
