import type { FdsDateValue, FdsIsDisabled, FdsName, FdsOnChangeCallback, FdsTooltipContent, FdsValidateCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The labels displayed as the day within the week. Expects an array of 7 letters,
     * starting at monday.
     *
     * @fontosdk
     */
    dayOfWeekLabels?: [
        string,
        string,
        string,
        string,
        string,
        string,
        string
    ];
    /**
     * @remarks
     * Whether or not the clear button (the "times" [X] icon) should be displayed.
     * Defaults to true.
     *
     * Pressing this button clears the CalendarInput value by calling onChange(null) if
     * !isDisabled. Which should set the value prop to null and thereby clearing the
     * input.
     *
     * @fontosdk
     */
    displayClearButton?: boolean;
    /**
     * @remarks
     * This can be one of two types:
     *
     * - function: a custom callback to format the resulting date rendered inside the
     *   {@link Label} component in any way you like by taking the given Date value and
     *   returning any string.
     * - object: a configuration object that is more limited in terms of formatting
     *   options, but allows users to enter the date value using 3 separated text input
     *   fields to quickly enter any value they like, without using the calendar UI.
     *
     * @example Function
     * ```js
     * (value) => `${value.getDate()}/${value.getMonth() + 1}/${value.getFullYear()}
     * ```
     *
     * @example Object
     * ```js
     * { separator: '/', order: ['date', 'month', 'year'] }
     * ```
     *
     * You can use any string as a separator, defaults to '/'. For the order, you can
     * use any order of 'date', 'month' and 'year' in an array.
     *
     * @fontosdk
     *
     * @param value - The selected date value.
     *
     * @returns The formatted date value.
     */
    formatDateLabel?: ((value: FdsDateValue) => string) | {
        /**
         * @fontosdk
         */
        separator: string;
        /**
         * @fontosdk
         */
        order: ('date' | 'month' | 'year')[];
    };
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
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
 * A calendar displayed inside a {@link Drop}, used for selecting a year, month and
 * day. The selected date is displayed as a {@link Label} inside the component.
 * This component doesn't support selecting a time value (hour, minute and second),
 * if this is desired consider using a {@link TimeSelect} or {@link DateTimeSelect}
 * instead.
 *
 * @see {@link fds-playground/calendar-input}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const CalendarInput: import("react").ForwardRefExoticComponent<Props & import("react").RefAttributes<HTMLElement>>;
export default CalendarInput;
