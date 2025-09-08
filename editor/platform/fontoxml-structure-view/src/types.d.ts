import type { ContextualOperation, ContextualOperationMenuGroup, ContextualOperationMenuItemWithDrop } from 'fontoxml-operations/src/types';
/**
 * Configures the Outline add-on.
 *
 * @fontosdk importable
 */
export declare type StructureViewConfiguration = {
    /**
     * Configure whether to show the Outline sidebar.
     *
     * @remarks
     * This configuration value can be used by applications that conditionally
     * need to show the Outline (or “outline”) sidebar only for certain
     * sessions. If the sidebar is never used, it’s better to simply remove the
     * fontoxml-structure-view add-on from the application.
     *
     * Defaults to `true`.
     *
     * @fontosdk
     */
    enableStructureView?: boolean;
    /**
     * Configure whether drag and drop is enabled.
     *
     * @remarks
     * This configuration value determines whether an author can drag
     * and drop items in the outline view. If it is set to true, there might be
     * additional configuration needed.
     *
     * Defaults to `false`.
     *
     * @fontosdk
     */
    enableDragAndDrop?: boolean;
    /**
     * Configure whether to open the Outline sidebar initially
     *
     * @remarks
     * Defaults to `false`.
     *
     * @fontosdk
     */
    openStructureViewInitially?: boolean;
    /**
     * @remarks
     * Optionally, a React component name that is shown at the very top of the Outline sidepanel.
     *
     * Fonto will pass a prop into this component, `isCollapsed`, informing you on whether the
     * sidepanel is collapsed/closed or expanded/open. When closed, the width of this screen estate
     * is approximately 56 pixels. When opened, the user can drag the sidepanel to a width of
     * their preference. The height of this UI area is not constrained.
     *
     * @fontosdk
     */
    structureViewHeaderComponentName?: string;
    /**
     * Configure additional operations for the Outline global menu.
     *
     * @remarks
     * This configuration value can be used to add new operations to the global
     * menu in the Outline. New operations will be added to the bottom of the menu.
     *
     * It accepts an array of {@link ContextualOperation}, {@link ContextualOperationMenuGroup},
     * or {@link ContextualOperationMenuItemWithDrop} and supports all the properties
     * (with exception for `hideIn`) therefore it is allowed to have more layers of menu.
     *
     * Defaults to `null`.
     *
     * # Example
     *
     * ```
     *
     * configurationManager.set('structure-view-configuration', {
     *	// Here other configuration options should be placed.
     *
     * 	structureViewGlobalMenuOperations: [
     * 			{ name: 'do-nothing' },
     * 			{
     * 				subMenuLabel: 'Menu with the drop',
     * 				subMenuIcon: 'fas fa-exclamation-triangle',
     * 				contents: [
     * 					{
     * 						contents: [{ name: 'do-nothing' }],
     * 					},
     * 				],
     * 			},
     * 		],
     * 	});
     *
     * ```
     *
     * @fontosdk
     */
    structureViewGlobalMenuOperations?: (ContextualOperation | ContextualOperationMenuGroup | ContextualOperationMenuItemWithDrop)[] | null;
};
