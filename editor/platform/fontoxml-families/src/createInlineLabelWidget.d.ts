import type { CvkWidget } from './types';
/**
 * @fontosdk
 */
declare type InlineLabelWidgetOptions = {
    /**
     * Use `sentence` to get non-capitalized text.
     *
     * @fontosdk
     */
    variation?: string;
};
/**
 * @remarks
 * Use this widget to display a given label in an inline widget area.
 *
 * Optionally, you can use the `variation` option set to `sentence` to get
 * non-capitalized text.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param label   - The label to be displayed.
 * @param options - The options for the inline label widget.
 */
export default function createInlineLabelWidget(label: string, options?: InlineLabelWidgetOptions): CvkWidget;
export {};
