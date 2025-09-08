import type { FC, ReactNode } from 'react';
import type { FdsColorName } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * @remarks
     * Renders the point on the timeline in the specified colorName.
     *
     * {@inheritDoc ../../types#FdsColorName}
     *
     * @fontosdk
     */
    colorName?: FdsColorName;
    /**
     * @remarks
     * Renders a date/time label or a custom label next to the point on the timeline.
     *
     * When specifying a Date instance, a date/time label will be presented formatted
     * as YYYY (only shown when it's not the current year) DD-MM and HH:MM.
     *
     * A custom label can be specified by specifying a string, this will directly
     * output the string value.
     *
     * @fontosdk
     */
    date?: Date | string;
};
/**
 * @remarks
 * An event presented in a {@link Timeline}. Renders a date/time or a custom
 * specified label and a point on the timeline in the desired color, based on the
 * "colorName" prop.
 *
 * @see {@link fds-playground/timeline}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const TimelineEvent: FC<Props>;
export default TimelineEvent;
