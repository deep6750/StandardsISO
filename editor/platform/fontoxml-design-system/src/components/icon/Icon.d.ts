import type { AriaAttributes, FC } from 'react';
import type { FdsColorName, FdsIconName, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsColorName}
     *
     * @fontosdk
     */
    colorName?: FdsColorName;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon: FdsIconName;
    /**
     * @remarks
     * Whether or not to render this icon inline with other text. (Set to true when
     * rendering this icon inside a <Text> or <Label>).
     *
     * @fontosdk
     */
    isInline?: boolean;
    /**
     * @remarks
     * Visually mirrors the icon horizontally.
     *
     * @fontosdk
     */
    flipHorizontal?: boolean;
    /**
     * @remarks
     * Visually mirrors the icon vertically.
     *
     * @fontosdk
     */
    flipVertical?: boolean;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @remarks
     * The size of Icon to render. The possible values are:
     *
     * - 's'
     * - 'm'
     * - 'l'
     *
     * @fontosdk
     */
    size?: string;
};
/**
 * @remarks
 * Renders an icon from {@link
 * fonto-documentation/docs/configure/learn-more-about/font-awesome.xml
 * | Font Awesome}.
 *
 * @see {@link fds-playground/icon}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Icon: FC<Props>;
export default Icon;
