import type { ComponentType, ElementType, ReactElement } from 'react';
import type { FdsIconName, FdsPaddingSize } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { ContextualOperation, ContextualOperationMenuGroup, ContextualOperationMenuItemWithDrop } from 'fontoxml-operations/src/types';
/**
 * @remarks
 * Object describing a sidebar tab to edit.
 *
 * @fontosdk importable
 */
export declare type SidebarTabConfigOverride = {
    /**
     * @remarks
     * Unique identifier for the tab, used to refer to it in operations
     *
     * @fontosdk
     */
    id: string;
    /**
     * @remarks
     * The icon to use on the tab's button. This should be one of the
     * [Font Awesome](fonto-documentation/docs/configure/learn-more-about/font-awesome.xml)
     * icons. Do not include the fa- prefix, just use the icon names as-is from the
     * documentation.
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * @remarks
     * Text to show on the tab's button
     *
     * @fontosdk
     */
    label?: string;
    /**
     * @remarks
     * Can be set to 'l' to make the sidebar extra wide while the tab is opened
     *
     * @fontosdk
     */
    size?: 'l' | 'm';
    /**
     * @remarks
     * Can be set to 0 to control the padding from within your Component yourself
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * @remarks
     * Text shown in the tooltip for the tab's button
     *
     * @fontosdk
     */
    tooltipContent?: string;
    /**
     * @remarks
     * Priority for the tab, controlling its position
     *
     * @fontosdk
     */
    priority?: number;
};
/**
 * @remarks
 * Object describing a sidebar tab to be added to the right hand side of the
 * editor. New sidebar tabs can be added using {@link registerEditorSidebarTab},
 * existing sidebars can be modified using {@link editEditorSidebarTab}.
 *
 * @fontosdk importable
 */
export declare type SidebarTabConfig = {
    /**
     * @remarks
     * Unique identifier for the tab, used to refer to it in operations
     *
     * @fontosdk
     */
    id: string;
    /**
     * @remarks
     * The icon to use on the tab's button. This should be one of the
     * [Font Awesome](fonto-documentation/docs/configure/learn-more-about/font-awesome.xml)
     * icons. Do not include the fa- prefix, just use the icon names as-is from the
     * documentation.
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * @remarks
     * Text to show on the tab's button
     *
     * @fontosdk
     */
    label: string;
    /**
     * @remarks
     * Can be set to `m` (default) or `l` to make the sidebar extra wide while the tab
     * is opened
     *
     * @fontosdk
     */
    size?: 'l' | 'm';
    /**
     * @remarks
     * Sets the paddingSize of the sidebar tab. Useful to set to 0 to manage the visual
     * space from within the sidebar Component yourself.
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * @remarks
     * Text shown in the tooltip for the tab's button
     *
     * @fontosdk
     */
    tooltipContent: string;
    /**
     * @remarks
     * React component to be shown in the tab
     *
     * @fontosdk
     */
    Component: ElementType;
    /**
     * @remarks
     * Priority for the tab, controlling its position
     *
     * @fontosdk
     */
    priority: number;
};
/**
 * @remarks
 * Object describing statusbar content to be added.
 *
 * @fontosdk importable
 */
export declare type StatusbarContentConfig = {
    /**
     * @remarks
     * Unique identifier for the content
     *
     * @fontosdk
     */
    id: string;
    /**
     * @remarks
     * React component to be shown in the statusbar
     *
     * @fontosdk
     */
    Component: ComponentType;
    /**
     * @remarks
     * Priority for the content, controlling its position
     *
     * @fontosdk
     */
    priority: number;
};
/**
 * @remarks
 * The configuration for the editor statusbar
 *
 * @fontosdk importable
 */
export declare type StatusbarConfiguration = {
    /**
     * @remarks
     * This property can be set to one of the following string values:
     * `"displayed-and-unpinned"`, `"displayed-and-pinned"` or `"hidden"`. Defalts to
     * `"displayed-and-unpinned"`.
     *
     * @fontosdk
     */
    embeddedModeInitialVisualization?: 'displayed-and-pinned' | 'displayed-and-unpinned' | 'hidden';
};
