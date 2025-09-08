import type { FC, ReactNode } from 'react';
import type { FdsAlign, FdsColorName, FdsDir, FdsFlexValue, FdsFontStackName, FdsLabelSizeName, FdsUserSelect } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsAlign}
     *
     * @fontosdk
     */
    align?: FdsAlign;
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
     * {@inheritDoc ../../types#FdsFontStackName}
     *
     * @fontosdk
     */
    fontStackName?: FdsFontStackName;
    /**
     * {@inheritDoc ../../types#FdsLabelSizeName}
     *
     * @fontosdk
     */
    size?: FdsLabelSizeName;
    /**
     * {@inheritDoc ../../types#FdsUserSelect}
     *
     * @fontosdk
     */
    userSelect?: FdsUserSelect;
};
/**
 * @remarks
 * Text is used to display textual content which wraps over multiple lines.
 *
 * When the content of Text matches the width of its container, it will break the
 * text on a word and start the sentence on the next line. If it is desired to
 * display your textual content on a single line and truncate it, consider using
 * {@link Label} instead.
 *
 * @see {@link fds-playground/text}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Text: FC<Props>;
export default Text;
