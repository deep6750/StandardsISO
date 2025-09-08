import type { FC } from 'react';
import type { FdsIsFocused, FdsIsPopoverOpened, FdsOnRefCallback, FdsPositionSpec, FdsSetIsPopoverOpened, FdsTogglePopover } from '../../types';
/**
 * @remarks
 * Parameters passed to a {@link RenderPopoverAnchorCallback} callback.
 *
 * @fontosdk
 */
declare type RenderPopoverAnchorCallbackParameters = {
    /**
     * {@inheritDoc ../../types#FdsIsFocused}
     *
     * @fontosdk
     */
    isFocused: FdsIsFocused;
    /**
     * {@inheritDoc ../../types#FdsIsPopoverOpened}
     *
     * @fontosdk
     */
    isPopoverOpened: FdsIsPopoverOpened;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsSetIsPopoverOpened}
     *
     * @fontosdk
     */
    setIsPopoverOpened: FdsSetIsPopoverOpened;
};
/**
 * @remarks
 * A callback that is called at render time, used to render an anchor point to
 * trigger a popover from.
 *
 * @fontosdk
 */
declare type RenderPopoverAnchorCallback = ({ isFocused, isPopoverOpened, onRef, setIsPopoverOpened, }: RenderPopoverAnchorCallbackParameters) => JSX.Element;
/**
 * @remarks
 * Parameters received by {@link RenderPopoverCallback}.
 *
 * @fontosdk
 */
declare type RenderPopoverCallbackParameters = {
    /**
     * {@inheritDoc ../../types#FdsSetIsPopoverOpened}
     *
     * @fontosdk
     */
    setIsPopoverOpened: FdsSetIsPopoverOpened;
};
/**
 * @remarks
 * A callback that is called at render time, used to render the {@link Popover}
 * corresponding to the anchor point.
 *
 * @fontosdk
 */
declare type RenderPopoverCallback = ({ setIsPopoverOpened, }: RenderPopoverCallbackParameters) => JSX.Element;
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Whether or not the popover is opened initially (from its first render). After
     * the first render, whether or not the popover is opened is determined by this
     * component's local state. Changing this prop afterwards won't affect it.
     *
     * @fontosdk
     */
    isPopoverOpenedInitially?: boolean;
    /**
     * @remarks
     * A position spec that is preferred (tried first) before the normal Popover
     * position spec. Eg. set this to:
     *
     * ```javascript
     * [
     *   { direction: positioner.DIRECTION_WEST, extension: positioner.EXTENSION_FORWARD },
     *   { direction: positioner.DIRECTION_WEST, extension: positioner.EXTENSION_BACKWARD },
     *   { direction: positioner.DIRECTION_WEST, extension: positioner.EXTENSION_CENTER }
     * ]
     * ```
     *
     * to try positioning the popover on the left of the element first (normally that
     * is tried last).
     *
     * @fontosdk
     */
    preferredPositionSpec?: FdsPositionSpec;
    /**
     * {@inheritDoc RenderPopoverAnchorCallback}
     *
     * @fontosdk
     */
    renderAnchor: RenderPopoverAnchorCallback;
    /**
     * {@inheritDoc RenderPopoverCallback}
     *
     * @fontosdk
     */
    renderPopover: RenderPopoverCallback;
};
/**
 * @remarks
 * A helper component used to easily position a {@link Popover} next to an anchor
 * element. Uses render functions to render both the desired anchor and {@link
 * Popover}.
 *
 * @see {@link fds-playground/popover-anchor}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const PopoverAnchor: FC<Props>;
export default PopoverAnchor;
