import type { SidebarTabConfig } from 'fontoxml-editor/src/types';
/**
 * @remarks
 * Add a tab to the sidebar of Fonto Review.
 *
 * Call this in the install file of the package providing the React component to
 * use as the sidebar tab's content. Sidebar tabs are ordered by priority in
 * descending order.
 *
 * The platform currently populates the sidebar based on the addons you have
 * integrated. Below is an overview of the {@link SidebarTabConfig} for each tab
 * that is provided by an addon. The 'Component' key has been omitted because it is
 * not overridable.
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
 * @fontosdk importable
 *
 * @param tab - Sidebar tab configuration.
 */
export default function registerReviewSidebarTab(tab: SidebarTabConfig): void;
