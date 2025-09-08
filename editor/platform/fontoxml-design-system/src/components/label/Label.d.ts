import type { FC, ReactNode } from 'react';
import type { FdsColorName, FdsDir, FdsFlexValue, FdsIsBold, FdsIsItalic, FdsLabelSizeName, FdsLetterSpacing, FdsTextTransform, FdsTooltipContent, FdsUserSelect } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsColorName}
     *
     * @fontosdk
     */
    colorName?: FdsColorName;
    /**
     * {@inheritDoc ../../types#FdsDir}
     *
     * @fontosdk
     */
    dir?: FdsDir;
    /**
     * {@inheritDoc ../../types#FdsFlexValue}
     *
     * @fontosdk
     */
    flex?: FdsFlexValue;
    /**
     * @remarks
     * Whether or not this renders as a block or inline block.
     *
     * @fontosdk
     */
    isBlock?: boolean;
    /**
     * {@inheritDoc ../../types#FdsIsBold}
     *
     * @fontosdk
     */
    isBold?: FdsIsBold;
    /**
     * {@inheritDoc ../../types#FdsIsItalic}
     *
     * @fontosdk
     */
    isItalic?: FdsIsItalic;
    /**
     * {@inheritDoc ../../types#FdsLetterSpacing}
     *
     * @fontosdk
     */
    letterSpacing?: FdsLetterSpacing;
    /**
     * {@inheritDoc ../../types#FdsLabelSizeName}
     *
     * @fontosdk
     */
    size?: FdsLabelSizeName;
    /**
     * {@inheritDoc ../../types#FdsTextTransform}
     *
     * @fontosdk
     */
    textTransform?: FdsTextTransform;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * {@inheritDoc ../../types#FdsUserSelect}
     *
     * @fontosdk
     */
    userSelect?: FdsUserSelect;
};
/**
 * @remarks
 * Label is used to display textual content on a single line.
 *
 * When the content of Label matches the width of its container, it truncates the
 * content. If it is desired to wrap your textual content over multiple lines,
 * consider using {@link Text} instead.
 *
 * @see {@link fds-playground/label}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Label: FC<Props>;
export default Label;
