import type { FC } from 'react';
import type { FdsIsDisabled, FdsLabelValue, FdsTooltipContent } from 'fontoxml-design-system/src/types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc fds/types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc fds/types#FdsLabelValue}
     *
     * @fontosdk
     */
    label?: FdsLabelValue;
    /**
     * @fontosdk
     * @deprecated This prop is no longer used and will be removed in 8.12.
     */
    resultsViewName?: string;
    /**
     * {@inheritDoc fds/types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * Displays a drop button allowing access to the Find and Replace controls.
 *
 * @fontosdk importable
 */
declare const FindAndReplaceDropButton: FC<Props>;
export default FindAndReplaceDropButton;
