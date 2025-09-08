import type { CvkWidget, IconWidgetOptions } from './types';
/**
 * @remarks
 * This widget is used to add an icon with an optional click operation or popover.
 * To use the click operation, supply the operation name in the `clickOperation`
 * option. Additionally, you can provide initial data for this operation by setting
 * the {@link OperationStepData} in the `clickOperationInitialData` option. To use the
 * popover, supply the popover id in the `clickPopoverComponentName` option and its
 * data in the `popoverData` option.
 *
 * Optionally provide tooltip text on the tooltipContent option.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param iconName - The icon name to use. This should be one of the
 *                   [Font Awesome](fonto-documentation/docs/configure/learn-more-about/font-awesome.xml)
 *                   icons. Do not include the fa- prefix, just use the icon
 *                   names as-is from the documentation.
 * @param options  - The options for the icon widget.
 */
export default function createIconWidget(iconName: string, options?: IconWidgetOptions): CvkWidget;
