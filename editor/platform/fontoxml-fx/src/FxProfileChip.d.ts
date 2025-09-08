import type { FC } from 'react';
import type { FdsLabelValue } from 'fontoxml-design-system/src/types';
import type { ProfileId } from './types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * ID of the profile you want to show on the chip.
     * It will take the profile data from the profile store from that ID.
     *
     * @fontosdk
     */
    profileId: ProfileId | null;
    /**
     * @remarks
     * If present, this will be used as the secondary label on the chip.
     *
     * The secondary label has the same properties as the one on the Chip component.
     *
     * See {@link Chip} for more information.
     *
     * The headline of the profile will be displayed as a secondaryLabel below
     * the name of the profile if there isn't a custom secondaryLabel specified.
     * When there is a custom secondaryLabel (either above or below), the
     * headline will be appended to the name of the profile in the label section
     * of the Chip, where the name will be bold followed by a | and then the
     * headline (in a smaller font size).
     *
     * @fontosdk
     */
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
     * @remarks
     * If present, the Chip will be displayed as condensed, displaying only the round
     * icon or image.
     *
     * See {@link Chip} for more information.
     *
     * @fontosdk
     */
    isCondensed?: boolean;
};
/**
 * @remarks
 * A component used to display the profile information for the specified
 * profile identifier.
 * If the profile headline is unavailable, the given secondaryLabel will be
 * used instead. If both are specified, both will be shown.
 *
 * @fontosdk importable
 */
declare const FxProfileChip: FC<Props>;
export default FxProfileChip;
