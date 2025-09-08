import type { AriaAttributes, AriaRole } from 'react';
import type { FdsFlexValue, FdsIconName, FdsIsBold, FdsIsDisabled, FdsIsSelected, FdsLabelValue, FdsOnClickCallback, FdsOnRefCallback, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 **/
declare type Props = {
    /**
     * @remarks
     * Set this to any valid CSS background-color value to override
     * the default (button like) background-color of a chip.
     *
     * Note: 'transparent' also works well here for example.
     *
     * Note: when setting this, you'll lose the different background
     * color on hover/focus/selected. The isDisabled opacity (0.4) overlay will
     * still be applied, as well as the isFocused box-shadow and/or the
     * isSelected box-shadow.
     *
     * @fontosdk
     **/
    backgroundColor?: string;
    /**
     * {@inheritDoc ../../types#FdsFlexValue}
     *
     * @fontosdk
     **/
    flex?: FdsFlexValue;
    /**
     * @remarks
     * Set this to any valid CSS color value to override
     * the default (button like, text) color of a chip.
     *
     * Note: color('text-inverse-color') also works well here for example,
     * especially with a custom darker backgroundColor as well.
     *
     * Note: when setting this, you'll lose the different background
     * color on hover/focus. The isDisabled opacity (0.4) overlay will
     * still be applied, as well as the isFocused box-shadow and/or the
     * isSelected box-shadow.
     *
     * @fontosdk
     **/
    foregroundColor?: string;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     **/
    iconAfter?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     **/
    iconBefore?: FdsIconName;
    /**
     * @remarks
     * Any valid value for an HTML <img> src attribute.
     *
     * @fontosdk
     **/
    imageBeforeSrc?: string;
    /**
     * @remarks
     * When true will render the Chip as a perfect circle, displaying, in order
     * of preference, either the given imageBeforeSrc, iconBefore, or
     * labelBefore.
     *
     * When false will render the Chip as a rounded "chip",
     * displaying from left to to right the given:
     * - imageBeforeSrc or labelBefore,
     * - iconBefore,
     * - label (with optional secondaryLabel),
     * - iconAfter,
     * depending on which props are set.
     *
     * @fontosdk
     **/
    isCondensed?: boolean;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     **/
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsIsSelected}
     *
     * @fontosdk
     **/
    isSelected?: FdsIsSelected;
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     **/
    label?: FdsLabelValue;
    /**
     * @remarks
     * One (preferred) or two characters to be displayed as an alternative to
     * an imageBeforeSrc.
     *
     * @fontosdk
     **/
    labelBefore?: string;
    /**
     * @remarks
     * Set this to any valid CSS background-color value to override
     * the default background-color of the rounded initials.
     *
     * @fontosdk
     **/
    labelBeforeBackgroundColor?: string;
    /**
     * @remarks
     * Set this to any valid CSS color value to override
     * the default text color of the rounded initials.
     *
     * @fontosdk
     **/
    labelBeforeForegroundColor?: string;
    /**
     * {@inheritDoc ../../types#FdsIsBold}
     *
     * @fontosdk
     **/
    labelIsBold?: FdsIsBold;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     **/
    onClick?: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     **/
    onIconAfterClick?: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     **/
    onRef?: FdsOnRefCallback;
    /**
     * @remarks
     * Optional label that appears above or below the main label.
     *
     * @fontosdk
     **/
    secondaryLabel?: {
        /**
         * @fontosdk
         **/
        value: FdsLabelValue;
        /**
         * @fontosdk
         **/
        position: 'above' | 'below';
    };
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     **/
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * A textual summation of a larger entity or a contextual action.
 * Chips should be used to display varying information/options in
 * a specific context. For example for momentary warnings, statuses,
 * or to display user profiles for work assignment (see {@link FxProfileChip}).
 * They can also be used to display applied filters. In this case, you
 * will often find them inside a {@link ChipGroup}.
 *
 * Chips are optionally clickable as a whole or with a clickable iconAfter,
 * e.g. to remove the chip, when the iconAfter is "far fa-remove".
 *
 * If the contents of the chip should be static and displayed consistently,
 * it might be better to use a {@link Button} instead. E.g. for actions such
 * as cancel, save or apply.
 *
 * When using a chip, keep the following in mind:
 * - Keep the contents short and descriptive
 * - Adding a nonarbitrary icon will improve scannability
 * - Avoid using a custom backgroundColor if you intend to add a click
 * operation, as this will remove the hover state which suggests clickability
 *
 * See the playground example for some varied examples on how a Chip can be used.
 *
 * @see {@link fds-playground/chip}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Chip: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default Chip;
