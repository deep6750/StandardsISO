import type { FdsIconName, FdsIsDisabled, FdsLabelValue, FdsMaxHeight, FdsOnChangeCallback, FdsTooltipContent, FdsValue, FdsVirtualBufferFactor } from '../../types';
/**
 * @remarks
 * An item with properties used to render {@link ListItem} components from.
 *
 * @fontosdk
 */
declare type Item = {
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     */
    label?: FdsLabelValue;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * {@inheritDoc ../../types#FdsValue}
     *
     * @fontosdk
     */
    value: FdsValue;
};
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Whether or not multiple selected values are allowed.
     *
     * @fontosdk
     */
    allowMultipleSelectedValues?: boolean;
    /**
     * {@inheritDoc Item}
     *
     * @fontosdk
     */
    items: Item[];
    /**
     * {@inheritDoc ../../types#FdsMaxHeight}
     *
     * @fontosdk
     */
    maxHeight: FdsMaxHeight;
    /**
     * {@inheritDoc ../../types#FdsOnChangeCallback}
     *
     * @fontosdk
     */
    onChange: FdsOnChangeCallback;
    /**
     * {@inheritDoc ../../types#FdsValue}
     *
     * @fontosdk
     */
    values?: FdsValue[];
    /**
     * {@inheritDoc ../../types#FdsVirtualBufferFactor}
     *
     * Defaults to 4.
     *
     * @fontosdk
     */
    virtualBufferFactor?: FdsVirtualBufferFactor;
};
/**
 * @remarks
 * A {@link VirtualList} which renders {@link MenuItem} components. This component
 * is generally used as a menu within drop components. For example, {@link
 * SingleAutocomplete} implements an ItemsMenu.
 *
 * @see {@link fds-playground/items-menu}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ItemsMenu: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default ItemsMenu;
