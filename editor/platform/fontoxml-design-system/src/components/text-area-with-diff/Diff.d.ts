import type { FC } from 'react';
import type { FdsDir, FdsStringValue, FdsUserSelect } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsDir}
     *
     * @fontosdk
     */
    dir?: FdsDir;
    /**
     * @remarks
     * Whether or not to render the diff as a single line that is truncated if it is
     * longer than the available space, or as a multiline component that breaks long
     * words if they don't fit the available horizontal space.
     *
     * @fontosdk
     */
    isSingleLine?: boolean;
    /**
     * @remarks
     * The original value to compare the current "value" against.
     *
     * @fontosdk
     */
    originalValue: FdsStringValue;
    /**
     * {@inheritDoc ../../types#FdsUserSelect}
     *
     * @fontosdk
     */
    userSelect?: FdsUserSelect;
    /**
     * {@inheritDoc ../../types#FdsStringValue}
     *
     * @fontosdk
     */
    value: FdsStringValue;
};
/**
 * @remarks
 * A component that is closely related to {@link TextAreaWithDiff}. This component
 * is non-interactive, it only shows a "diff" between the given "originalValue" and
 * "value". The diff is visualized by rendering red strikethrough and underlined
 * text for deletions and green underlined text for additions. The text that makes
 * up the value can be selected.
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Diff: FC<Props>;
export default Diff;
