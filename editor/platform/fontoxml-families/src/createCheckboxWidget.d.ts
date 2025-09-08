import type { CvkWidget, IconWidgetOptions } from './types';
/**
 * @remarks
 * This widget is used to display a checkbox. This widget uses the {@link
 * createIconWidget}, which means that all options present on the {@link
 * createIconWidget} can be set for this widget.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param checked - `true` if it should be checked initially, `false` otherwise.
 * @param options - Options passed to {@link createIconWidget}.
 */
export default function createCheckboxWidget(checked: boolean, options: IconWidgetOptions): CvkWidget;
