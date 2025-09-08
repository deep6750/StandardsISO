import type { FC } from 'react';
import type { FdsColorName } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The code point to render as a symbol, must be a valid unicode code point.
     *
     * @fontosdk
     */
    code: string;
    /**
     * @fontosdk
     */
    colorName?: FdsColorName;
    /**
     * @remarks
     * A CSS font-family string that will be prepended to the default FDS 'content'
     * font-family to render the Unicode symbols.
     * Note: when the browser renders a character (of a Unicode symbol) it uses the
     * first font in the font-family string that has a glyph for that character. So
     * by prepending a custom font name, that font gets the first chance to provide
     * a glyph and render the character.
     *
     * This can be used to render certain unicode icons you use commonly in your
     * publications with your own custom (publication) font. This is usually set when
     * using a custom (publication) font for certain/all parts of your document in the
     * editor (via the {@link registerFontStack} API and related fontStack CVK option).
     *
     * Setting the same font-family for both the CVK content and the special characters
     * UI ensures users do not get confused by having the same symbol render
     * differently in different places.
     *
     * @fontosdk
     */
    primaryFontFamily?: string;
    /**
     * @remarks
     * The size of symbol to render. The possible values are:
     *
     * - 's'
     * - 'm'
     * - 'l'
     *
     * @fontosdk
     */
    size?: 'l' | 'm' | 's';
};
/**
 * @remarks
 * Renders a unicode code point as a symbol, looking similar to an {@link Icon}.
 *
 * @see {@link fds-playground/unicode-symbol}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const UnicodeSymbol: FC<Props>;
export default UnicodeSymbol;
