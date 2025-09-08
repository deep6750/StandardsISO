import type { FdsDateValue, FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsPlaceholder, FdsTooltipContent, FdsValidateCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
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
 * Three {@link SingleAutocomplete} components, used for selecting and hour, minute
 * and second value. This component doesn't support selecting a date value (year,
 * month and day), if this is desired consider using a {@link CalendarInput} or
 * {@link DateTimeSelect} instead.
 *
 * @see {@link fds-playground/time-select}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const TimeSelect: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default TimeSelect;
