import type { AriaAttributes, FC } from 'react';
import type { FdsLabelValue, FdsTooltipContent } from 'fontoxml-design-system/src/types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The name of the full character set that will be used for the search
     * results, fallback characters, and quick access characters, as used in
     * {@link SpecialCharactersManager#addCharacterSetPath}.
     *
     * @fontosdk
     */
    characterSet: string;
    /**
     * @remarks
     * The filter category from the specified `characterSet` which is used to
     * fill the character grid when there are no recently used characters. This
     * category is equivalent to one of the 'labels' used on
     * {@link SpecialCharacterSetItem}.
     *
     * The number of fallback characters is limited to 12. Characters added past
     * this limit will be excluded from the character grid.
     *
     * @fontosdk
     */
    fallbackCategory?: string;
    /**
     * {@inheritDoc fds/types#FdsLabelValue}
     *
     * @fontosdk
     */
    label?: FdsLabelValue;
    /**
     * @remarks
     * The filter categories from the specified `characterSet` which are used to
     * create and populate submenus that provide a more convenient way to access
     * commonly-used characters. This should be a curated subset of characters
     * tagged with user-specified labels in the specified `characterSet`. These
     * categories are equivalent to the 'labels' used on
     * {@link SpecialCharacterSetItem}.
     *
     * The number of quick-access categories is limited to 5, and the
     * number of characters per quick-access category is limited to 24
     * characters. Categories or characters added past this limit will be
     * excluded from the rendered drop menu.
     *
     * @fontosdk
     */
    quickAccessCategories?: string[];
    /**
     * {@inheritDoc fds/types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * Renders a drop button with a menu containing a search input to filter the
 * default set of special characters, a grid showing recently used characters or
 * fallback characters, and submenus providing a grid of configured quick access
 * characters. The recently used characters are cached in browser local storage.
 *
 * @fontosdk importable
 *
 */
declare const SpecialCharactersDropButton: FC<Props>;
export default SpecialCharactersDropButton;
