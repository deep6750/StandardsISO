import type { FC } from 'react';
import type { FdsOnRefCallback, FdsPositionSpec, FdsRenderDropAnchorCallback, FdsRenderDropCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Whether or not the drop is opened initially (from its first render). After the
     * first render, whether or not the drop is opened is determined by this
     * component's local state. Changing this prop afterwards won't affect it.
     *
     * @fontosdk
     */
    isDropOpenedInitially?: boolean;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * @remarks
     * A position spec that is preferred (tried first) before the normal drop position
     * spec. Eg. set this to:
     *
     * ```javascript
     * [
     *   { direction: positioner.DIRECTION_WEST, extension: positioner.EXTENSION_FORWARD },
     *   { direction: positioner.DIRECTION_WEST, extension: positioner.EXTENSION_BACKWARD },
     *   { direction: positioner.DIRECTION_WEST, extension: positioner.EXTENSION_CENTER }
     * ]
     * ```
     *
     * to try positioning the drop on the left of the element first (normally that is
     * tried last).
     *
     * This is optional and defaults to an empty array, which internally falls back on a
     * preferredPositionSpec suitable for drops (i.e. bias to DIRECTION_SOUTH).
     *
     * @fontosdk
     */
    preferredPositionSpec?: FdsPositionSpec;
    /**
     * {@inheritDoc FdsRenderDropAnchorCallback}
     *
     * @fontosdk
     */
    renderAnchor: FdsRenderDropAnchorCallback;
    /**
     * {@inheritDoc FdsRenderDropCallback}
     *
     * @fontosdk
     */
    renderDrop: FdsRenderDropCallback;
};
/**
 * @remarks
 * A helper component used to easily position a {@link Drop} next to an anchor
 * element. Uses render functions to render both the desired anchor and {@link
 * Drop}.
 *
 * @see {@link fds-playground/drop-anchor}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const DropAnchor: FC<Props>;
export default DropAnchor;
