import type { AriaAttributes, FC, ReactNode } from 'react';
import type { FdsFlexValue, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * If set to true, will clone each of the child components and set these
     * props on them:
     * - isCondensed: true
     * - onClick: null
     * - tooltipContent: null
     * If your child components are an FDS Chip, this will work out-of-the-box.
     * Otherwise you have to pass these props from your custom component into
     * the FDS Chip that you render in your custom component.
     *
     * @fontosdk
     */
    autoCondense?: boolean;
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsFlexValue}
     *
     * @fontosdk
     */
    flex?: FdsFlexValue;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * A component group for its child {@link Chip} components, handling horizontal
 * spacing and wrapping of these components.
 * Can also automatically condense chips and then uses a popover to display
 * the "full" chips. See the playground example and autoCondense prop for details.
 *
 * @see {@link fds-playground/chip}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ChipGroup: FC<Props>;
export default ChipGroup;
