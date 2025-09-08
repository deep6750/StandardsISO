import type { CvkWidget } from './types';
/**
 * @fontosdk
 */
declare type WidgetContainerOptions = {
    /**
     * The orientation of how to stack the children.
     * One of "horizontal" or "vertical".
     * @fontosdk
     */
    stackChildren?: 'horizontal' | 'vertical';
    /**
     * The side of the container on which to align widgets horizontally.
     * One of "left", "center" or "right".
     * @fontosdk
     */
    horizontalAlignment?: 'center' | 'left' | 'right';
    /**
     * The side of the container on which to align widgets vertically.
     * One of "top", "center" or "bottom".
     * @fontosdk
     */
    verticalAlignment?: 'bottom' | 'center' | 'top';
    /**
     * The user interaction with the container to make it visible.
     * Default value is "always" and the other option is "has-focus".
     * @fontosdk
     */
    showWhen?: 'always' | 'has-focus';
};
/**
 * @remarks
 * This widget is used to display multiple widgets in a horizontal or a vertical
 * layout. Besides that, this group of widgets can be set to be visible only when
 * the container has focus or is hovered over with the mouse. This widget can be
 * used in any widget area.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param widgets - An array of widgets to display.
 * @param options - The options for the widget container.
 */
export default function createWidgetContainer(widgets: CvkWidget[], options?: WidgetContainerOptions): CvkWidget;
export {};
