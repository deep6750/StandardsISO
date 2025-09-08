import type { CvkWidget } from './types';
/**
 * @fontosdk
 */
declare type LabelWidgetOptions = {
    /**
     * Use `sentence` to get non-capitalized text.
     *
     * @fontosdk
     */
    variation?: string;
};
/**
 * @remarks
 * This widget is used to display a given label in a widget area.
 *
 * Optionally, you can use the `variation` option set to `sentence` to get
 * non-capitalized text.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param label   - The label to be displayed.
 * @param options - The options for the label widget.
 */
export default function createLabelWidget(label: string, options?: LabelWidgetOptions): CvkWidget;
export {};
