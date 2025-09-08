import type { FdsColorName, FdsHref, FdsIconAfterName, FdsIconName, FdsIsBold, FdsIsDisabled, FdsIsFocused, FdsLabelSizeName, FdsLabelValue, FdsOnClickCallback, FdsOnRefCallback, FdsTarget, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsColorName}
     *
     * @fontosdk
     */
    colorName?: FdsColorName;
    /**
     * {@inheritDoc ../../types#FdsHref}
     *
     * @fontosdk
     */
    href?: FdsHref;
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     */
    label?: FdsLabelValue;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsIconAfterName}
     *
     * @fontosdk
     */
    iconAfter?: FdsIconAfterName;
    /**
     * {@inheritDoc ../../types#FdsIsBold}
     *
     * @fontosdk
     */
    isBold?: FdsIsBold;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick?: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsLabelSizeName}
     *
     * @fontosdk
     */
    size?: FdsLabelSizeName;
    /**
     * {@inheritDoc ../../types#FdsTarget}
     *
     * @fontosdk
     */
    target?: FdsTarget;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @remarks
     * The CSS value for user-select. The possible values are:
     *
     * - 'none',
     * - 'text'
     *
     * Defaults to 'none'.
     *
     * @fontosdk
     */
    userSelect?: 'none' | 'text';
};
/**
 * @remarks
 * A clickable link, renders an optional {@link Label} and {@link Icon} before
 * and/or after. Generally used as an inline link within {@link Text}.
 *
 * @see {@link fds-playground/text-link}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const TextLink: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default TextLink;
