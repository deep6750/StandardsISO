import type { SidebarTabConfigOverride } from './types';
/**
 * @remarks
 * Edit a pre-existing tab on Fonto Review's sidebar.
 *
 * Call this in the install file of any package. Make sure you have a dependency
 * on the addon whose sidebar tab you want to edit. Sidebar tabs are ordered by
 * decreasing priority.
 *
 * The platform currently populates the sidebar based on the addons you have
 * integrated. Below is an overview of the {@link SidebarTabConfig} for each tab
 * that is provided by an addon. You cannot override the 'Component'.
 *
 * If you want to register a new custom sidebar tab, use {@link
 * registerReviewSidebarTab} from this package instead.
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
 * The given id determines which registered review sidebar tab you will override.
 * All the other properties can be optionally overridden.
 *
 * @fontosdk importable
 *
 * @param tab - Sidebar tab configuration to override.
 */
export default function editReviewSidebarTab(tab: SidebarTabConfigOverride): void;
