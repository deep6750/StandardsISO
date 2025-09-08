import type { AriaAttributes, FC } from 'react';
import type { FdsIconName, FdsIsDisabled, FdsIsSelected, FdsLabelValue, FdsOnClickCallback, FdsRenderDrop, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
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
     * @remarks
     * Whether or not the drop button should be rendered in a disabled state.
     *
     * @fontosdk
     */
    isDropButtonDisabled?: boolean;
    /**
     * {@inheritDoc ../../types#FdsIsSelected}
     *
     * @fontosdk
     */
    isSelected?: FdsIsSelected;
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     */
    label?: FdsLabelValue;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick: FdsOnClickCallback;
    /**
     * {@inheritDoc ../../types#FdsRenderDrop}
     *
     * @fontosdk
     */
    renderDrop: FdsRenderDrop;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @remarks
     * Allows you to override the background and border color from its default
     * values.
     *
     * Default values are based on the context where you use the split button
     * with drop (e.g.: masthead, masthead tab buttons, toolbar).
     *
     * Defaults to 'default', which then interpreted based on the context.
     *
     * Please visit the Button playground example for visual examples for each
     * type in each context.
     *
     * @fontosdk
     */
    type?: 'default' | 'error' | 'primary' | 'transparent' | 'warning';
};
/**
 * @remarks
 * A {@link DropButton} which renders two {@link Button} components with the
 * specified props.
 *
 * The two buttons are visually "split" by a border within the same container. The
 * first button has the specified label and icon and executes the specified onClick
 * handler. The second one is rendered only with an angle-down (or angle-up) icon
 * and controls the state of the drop.
 *
 * If a click handler on the first button isn't desired and the button should only
 * toggle the drop, consider using {@link ButtonWithDrop} instead.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SplitButtonWithDrop: FC<Props>;
export default SplitButtonWithDrop;
