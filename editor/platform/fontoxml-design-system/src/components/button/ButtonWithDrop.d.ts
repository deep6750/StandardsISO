import type { AriaAttributes, FC } from 'react';
import type { FdsIconName, FdsIsDisabled, FdsIsSelected, FdsLabelValue, FdsRenderDrop, FdsTooltipContent } from '../../types';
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
     * Default values are based on the context where you use the button with
     * drop (e.g.: masthead, masthead tab buttons, toolbar).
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
 * A {@link DropButton} which renders a {@link Button} with the specified props.
 *
 * This button only toggles the rendered drop. If a click handler on the button is
 * desired, consider using {@link SplitButtonWithDrop} instead.
 *
 * @see {@link fds-playground/masthead}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ButtonWithDrop: FC<Props>;
export default ButtonWithDrop;
