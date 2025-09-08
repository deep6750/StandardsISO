import type { FdsDateValue, FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsPlaceholder, FdsTooltipContent, FdsValidateCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * A function to format the resulting date rendered inside the {@link Label}
     * component.
     *
     * @fontosdk
     *
     * @param value - The selected date value.
     */
    formatDateLabel?: (value: FdsDateValue) => string;
    /**
     * {@inheritDoc ../../types#FdsPlaceholder}
     *
     * @fontosdk
     */
    hoursPlaceholder?: FdsPlaceholder;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsPlaceholder}
     *
     * @fontosdk
     */
    minutesPlaceholder?: FdsPlaceholder;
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
     * {@inheritDoc ../../types#FdsPlaceholder}
     *
     * @fontosdk
     */
    secondsPlaceholder?: FdsPlaceholder;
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
     * {@inheritDoc ../../types#FdsDateValue}
     *
     * @fontosdk
     */
    value?: FdsDateValue;
};
/**
 * @remarks
 * Combining the power of {@link CalendarInput} and {@link TimeSelect},
 * DateTimeSelect allows selecting both a date and a time resulting in a single
 * Date value.
 *
 * @see {@link fds-playground/date-time-select}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const DateTimeSelect: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default DateTimeSelect;
