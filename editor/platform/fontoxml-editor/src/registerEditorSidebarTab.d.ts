import type { SidebarTabConfig } from './types';
/**
 * @remarks
 * Add a tab to Fonto's sidebar.
 *
 * Call this in the install file of the package providing the React component to
 * use as the sidebar tab's content. Sidebar tabs are ordered by decreasing
 * priority.
 *
 * The platform currently populates the sidebar based on the addons you have
 * integrated. Below is an overview of the {@link SidebarTabConfig} for each tab
 * that is provided by an addon. The 'Component' key has been omitted because it is
 * not overridable.
 *
 * If you want to modify these sidebar tabs, use {@link editEditorSidebarTab} from
 * this package instead.
 *
 * {@link fonto-documentation/docs/add-ons/fontoxml-attributes-editor.xml | Attributes editor}; Used for
 * displaying a form-like interface that allows editing attributes based on
 * configuration.
 *
 * - id: `'properties'`
 * - icon: `'sliders'`
 * - label: `t('Properties')`
 * - tooltipContent:
 *   `t('Lists the attributes of the selected element and allows for editing them.')`
 * - priority: `90`
 *
 * {@link fonto-documentation/docs/add-ons/fontoxml-find-and-replace.xml | Find and Replace panel}; Used for
 * searching into the document and displaying/replacing the results.
 *
 * - id: `'search'`
 * - icon: `'SearchSidebarTabIcon'`
 * - label: `t('Search')`
 * - size: `'m'`
 * - tooltipContent: `t('Open Find and Replace (F3) / (Ctrl + F) / (CMD + F)')`
 * - priority: `20`
 *
 * {@link fonto-documentation/docs/add-ons/fontoxml-xml-view.xml | XML source view}; Used for showing the XML
 * source for the currently focused document.
 *
 * - id: `'source'`
 * - icon: `'code'`
 * - label:
 *   `configurationManager.get('show-xml-source-view-tab-label') ? t('Source') : ''`
 * - size: `'l'`
 * - tooltipContent: `t('XML source code')`
 * - priority: `0`
 *
 * Note how this configuration depends on the `show-xml-source-view-tab-label`
 * config variable.
 *
 * The given id determines which registered editor sidebar tab you will override.
 * All the other properties can be optionally overridden.
 *
 * @fontosdk importable
 *
 * @param tab - Sidebar tab configuration.
 */
export default function registerEditorSidebarTab(tab: SidebarTabConfig): void;
