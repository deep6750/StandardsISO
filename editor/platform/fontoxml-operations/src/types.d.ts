import type { FdsIconName } from 'fontoxml-design-system/src/types';
import type Notifier from 'fontoxml-utils/src/Notifier';
import type { CANCEL_OPERATION } from './addAction';
/**
 * @remarks
 * Asynchronous callback function which defines the actual behavior of the action.
 *
 * The callback receives the current operation {@link OperationStepData} as the
 * first and only argument. It should return nothing (undefined) or a {@link
 * CANCEL_OPERATION} value to cancel the whole operation (under certain
 * conditions). If your action is asynchronous, you can return a promise that
 * eventually resolves into undefined or {@link CANCEL_OPERATION}.
 *
 * @fontosdk importable
 */
export declare type ActionRunCallback<TData extends {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
}> = (stepData: OperationStepData & Partial<TData>) => Promise<typeof CANCEL_OPERATION | undefined | void> | typeof CANCEL_OPERATION | undefined | void;
/**
 * @remarks
 * Optional asynchronous callback function which can be implemented to calculate
 * the current state of operations using this action. Useful if your action
 * needs to manipulate the state of operations it is included in.
 *
 * The callback receives the current operation {@link OperationStepData} as the
 * first and only argument. It should return the new {@link OperationState}. If
 * determining the operation state is asynchronous, you can return a promise
 * that eventually resolves into the new operation state.
 *
 * @fontosdk importable
 */
export declare type ActionGetStateCallback<TData extends {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
}> = (stepData: OperationStepData & Partial<TData>) => OperationState | Promise<OperationState>;
/**
 * @remarks
 * The callback receives the current operation {@link OperationStepData} as the
 * first and only argument. It should return the transformed
 * {@link OperationStepData}. If your transform is asynchronous, you can return
 * a promise that eventually resolves into the transformed step data.
 *
 * @fontosdk importable
 */
export declare type TransformRunCallback<TData extends {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
}> = (stepData: OperationStepData & Partial<TData>) => Promise<OperationStepData & Partial<TData>> | (OperationStepData & Partial<TData>);
/**
 * @remarks
 * Setting this function is useful when:
 *
 * - the transform is not entirely without side-effects;
 * - or getting the operation state can be simpified.
 *
 * The operation state can be changed by setting the `operationState` ({@link
 * OperationState}) property on the {@link OperationStepData} object. The step
 * data object should either be returned from this callback function, or a
 * promise returned from this function should resolve to it.
 *
 * This callback function receives the current operation
 * {@link OperationStepData} as the first and only argument.
 *
 * @fontosdk importable
 */
export declare type TransformGetStateCallback<TData extends {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
}> = (stepData: OperationStepData & Partial<TData>) => Promise<OperationStepData & Partial<TData>> | (OperationStepData & Partial<TData>);
/**
 * @remarks
 * {@link Operation} state is represented using an object containing two boolean
 * properties: active and enabled. These properties are usually reflected in the
 * rendering of UI elements related to this operation.
 *
 * More information can be found in our {@link
 * fonto-documentation/docs/configure/learn-more-about/operations.xml | Operations
 * concept page}.
 *
 * @see {@link Operation}
 *
 * @fontosdk importable
 */
export declare type OperationState = {
    /**
     * @remarks
     * Whether the operation can be executed in the current context.
     *
     * @fontosdk
     */
    enabled: boolean;
    /**
     * @remarks
     * Whether the operation is considered "applied" in the current context.
     * Executing the operation is likely to revert this state. Buttons of active
     * operations display as pressed.
     *
     * @fontosdk
     */
    active: boolean;
};
/**
 * @remarks
 * The operations pipeline passes a state object through a number of operation
 * steps. These steps may mutate this object. This way, information can flow
 * through an {@link Operation}.
 *
 * More information can be found in our {@link
 * fonto-documentation/docs/configure/learn-more-about/operations.xml | Operations
 * concept page}.
 *
 * @see {@link Operation}
 * @see {@link OperationStepDataTemplate}
 *
 * @fontosdk importable
 */
export declare type OperationStepData = OperationData & {
    /**
     * @remarks
     * The state of the operation. Not always present.
     *
     * @fontosdk
     */
    operationState?: OperationState;
};
/**
 * @remarks
 * The unique name with which an operation can be identified.
 *
 * @see {@link Operation}
 * @see {@link OperationStepDataTemplate}
 *
 * @fontosdk importable
 */
export declare type OperationName = string;
/**
 * @remarks
 * The information to pass to an operation.
 *
 * @see {@link Operation}
 * @see {@link OperationStepDataTemplate}
 *
 * @fontosdk importable
 */
export declare type OperationData = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
/**
 * @remarks
 * The operations pipeline passes a state object through a number of operation
 * steps. Steps may either mutate this object directly (such as transforms), or
 * use a template in their data property to add properties.
 *
 * In step data templates, double curly braces can be used to refer to the value
 * of existing properties. Within these curly braces, either use direct property
 * names, or use dotted paths to refer to subproperties. For example, given the
 * following incoming step data:
 *
 * ```
 * {
 *   "movingNodes": [
 * 		{ "nodeId": 123 }
 *   ]
 * }
 * ```
 *
 * and given the following template (in the step's `data` property):
 *
 * ```
 * "data": {
 *   "contextNodeId": "{{movingNodes.0.nodeId}}",
 *   "content": "Test"
 * }
 * ```
 *
 * the step with this template will receive a `contextNodeId` property set to
 * 123 and a `content` property set to "Test", in addition to any other
 * properties passed through the operation pipeline.
 *
 * @see {@link Operation}
 * @see {@link OperationStepData}
 * @see {@link OperationStepDataTemplate}
 *
 * @fontosdk importable
 */
export declare type OperationStepDataTemplate = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
    /**
     * @remarks
     * The state of the operation. Not always present.
     *
     * @fontosdk
     */
    operationState?: OperationState;
};
/**
 * @remarks
 * Operations are the building blocks for all interaction with the application
 * state of Fonto and the XML Fonto has loaded. Operations range from inserting
 * text to opening sidebars or saving the document.
 *
 * More information can be found in our {@link
 * fonto-documentation/docs/configure/learn-more-about/operations.xml | Operations
 * concept page}. Also refer to our guide on {@link
 * fonto-documentation/docs/configure/operations.xml | creating operations}.
 *
 * @fontosdk importable
 */
export declare type Operation = {
    /**
     * @remarks
     * The label used when the operation is used in a UI element such as a button
     * or menu item. Defaults to the name of the operation (eg. insert-text).
     *
     * @fontosdk
     */
    label?: string;
    /**
     * @remarks
     * The description is used as tooltip text by UI elements using the operation.
     *
     * @fontosdk
     */
    description?: string;
    /**
     * @remarks
     * The icon displayed by UI elements using the operation. This should be one of the
     * {@link fonto-documentation/docs/configure/learn-more-about/font-awesome.xml |
     * FontAwesome} icons. Do not include the fa- prefix, just use the icon
     * names as-is from the documentation.
     *
     * @fontosdk
     */
    icon?: string;
    /**
     * @remarks
     * Determines whether failure of the operation should redirect to the error route.
     * If false (the default value), a modal will be shown if the operation fails.
     *
     * @fontosdk
     */
    errorsAreFatal?: boolean;
    /**
     * @remarks
     * The steps executed when the operation is invoked. Steps form a pipeline,
     * passing step data from each step to the next. If steps is set,
     * alternatives can not be used. Make sure to use either one.
     *
     * @fontosdk
     */
    steps?: OperationStep | OperationStep[];
    /**
     * @remarks
     * For operations with side-effects, it may be necessary to provide separate
     * steps used to compute the state of the operation. Defaults to the steps
     * of the operation, but using the getState callbacks for transforms and
     * actions as appropriate.
     *
     * @fontosdk
     */
    getStateSteps?: OperationStep | OperationStep[];
    /**
     * @remarks
     * The data with which to start the steps and getStateSteps pipelines. This
     * data is extended during the run of this operation.
     *
     * @fontosdk
     */
    initialData?: OperationStepData;
    /**
     * @remarks
     * Sets a keyboard listener that executes this operation when a particular
     * combination is pressed. While it is possible to use a ctrl+b/cmd+b
     * keybinding here, it would cause the shortcut win+b on Windows or super+b
     * on Linux to also bind to the operation. Use osxKeyBinding if this should
     * not happen. Please note that browser keybindings and OS keybindings are
     * reserved and will take precedence over any keybinding you will configure
     * for Fonto.
     *
     * @fontosdk
     */
    keyBinding?: OperationKeyBinding;
    /**
     * @remarks
     * Prevents Fonto from actually listening for the keyboard combination,
     * causing it to only be shown in the UI.
     *
     * @fontosdk
     */
    keyBindingDisabled?: boolean;
    /**
     * @remarks
     * Allows the keyBinding to work in any part of Fonto, except when focusing
     * the editor is not allowed (eg. when a Modal is opened). Normally a
     * keyBinding for an operation only works when the content view is focused.
     * Warning: we only recommend using this for operations that do not modify
     * the document. Changing the document is almost always done contextually to
     * your cursor position or selection. If your operation keyBinding is global,
     * your cursor or selection might not even be visible to the user (because
     * they scrolled their viewport), which might result in a change to the
     * document that the user is unaware of because they (accidentally)
     * triggered a global keyBinding.
     *
     * @fontosdk
     */
    keyBindingIsGlobal?: boolean;
    /**
     * @remarks
     * Keybindings for Mac OSX keyboards. This can be used to redefine shortcuts
     * using the cmd key instead of the ctrl key.
     *
     * @fontosdk
     */
    osxKeyBinding?: string;
    /**
     * @remarks
     * If set to a list of operation names, this operation will adopt the
     * behavior of the first of these operations which is enabled. If
     * alternatives is set, steps can not be used. Make sure to use either one.
     *
     * @fontosdk
     */
    alternatives?: string[];
    /**
     * @remarks
     * Only used for the copy-paste operations since they are required to run
     * synchronously because of Browser security rules.
     *
     * @fontosdk
     */
    isSynchronous?: boolean;
    /**
     * @remarks
     * Used for some operations that should kick in when nothing else is
     * focused, but keep normal browser behaviour if there is anything focused.
     *
     * @fontosdk
     */
    keyBindingIsGlobalIfNothingIsFocused?: boolean;
};
/**
 * @remarks
 * A string expressing a key binding. Some examples of key bindings are:
 *
 * - Single key: `a`
 * - Combo: `ctrl+a`
 * - Alternatives: `ctrl+a/alt+a`
 *
 * Note that alternatives are split on the slash ('/') and each part is
 * considered as an individual key binding.
 *
 * The available keys are:
 *
 * - Character keys (`a` thru `z`)
 * - Number keys (`0` thru `9`)
 * - Numpad number keys (`0` thru `9`)
 * - Function keys (`f1` thru `f25`)
 * - Shift (`shift`, `⇧`)
 * - Control (`ctrl`, `⌃`)
 * - Alt (`alt`, `option`, `⌥`)
 * - Meta (`cmd`, `meta`, `super`, `win`, `⌘`)
 * - Backspace (`backspace`, `⌫`)
 * - Tab (`tab`, `⇆`, `⇥`)
 * - Return (`enter`, `return`, `↩`, `⌅`)
 * - Pause/Break (`pause`, `pause-break`)
 * - Caps Lock (`caps`, `caps-lock`, `⇪`)
 * - Escape (`esc`, `escape`, `⎋`)
 * - Space (`space`)
 * - Page-Up (`pgup`, `page-up`, `↖`)
 * - Page-Down (`pgdown`, `page-down`, `↘`)
 * - End (`end`, `⇟`)
 * - Home (`home`, `⇞`)
 * - Insert (`ins`, `insert`)
 * - Delete (`del`, `delete`)
 * - Left Arrow (`arrow-left`, `left`, `←`)
 * - Up Arrow (`arrow-up`, `up`, `↑`)
 * - Right Arrow (`arrow-right`, `right`, `→`)
 * - Down Arrow (`arrow-down`, `down`, `↓`)
 * - Numpad multiply (`asterisk`, `multiply`, `star`, `*`)
 * - Numpad plus (`plus`, `+`)
 * - Subtract (`subtract`, `-`)
 * - Semicolon (`semicolon`, `;`)
 * - Equals (`equals`, `=`)
 * - Comma (`comma`, `,`)
 * - Period (`full-stop`, `period`, `.`)
 * - Slash (`forward-slash`, `slash`, `/`)
 * - Tick (`back-quote`, `tick`, ```)
 * - Open bracket (`open-bracket`, `[`)
 * - Back slash (`back-slash`, `\`)
 * - Close backet (`close-bracket`, `]`)
 * - Apostrophe (`apostrophe`, `quote`, `'`)
 *
 * @fontosdk importable
 */
export declare type OperationKeyBinding = string;
/**
 * @remarks
 * A single step in an {@link Operation}
 *
 * More information can be found in our
 * {@link fonto-documentation/docs/configure/learn-more-about/operations.xml | Operations concept page}.
 *
 * @fontosdk importable
 */
export declare type OperationStep = {
    /**
     * @remarks
     * A description of the step to call. This usually consists of two parts:
     * the type of the step and the name of the step. Examples of a step type
     * are `operation/do-something`, `action/doSomething`,
     * `transform/setSomething`.
     *
     * @fontosdk
     */
    type: string;
    /**
     * @remarks
     * The template used to modify the OperationStepData passed to the step.
     *
     * @fontosdk
     */
    data: OperationStepDataTemplate;
};
/**
 * @remarks
 * Defines the 'contextual operations' of nodes matching a given selector. These
 * are shown in places like the Outline, the elements menu button in the
 * content view, the breadcrumbs bar or the context menu.
 * Read more on which operations to include in a context menu in our {@link fonto-documentation/docs/configure/context-menu.xml | context menu guidelines}.
 *
 * The hideIn property describes in which views the operation is **not**
 * applicable. This is optional and defaults to hiding nowhere. Possible values
 * are 'context-menu', 'element-menu', 'breadcrumbs-menu', 'structure-view' and
 * 'context-menu-in-review'.
 *
 * - `context-menu`: The right click mouse menu, opens when the user right
 *   clicks on an element with contextual operations.
 * - `element-menu`: A menu configured by the {@link
 *   createElementMenuButtonWidget}. The `element-menu` is also by default on
 *   the table cell, but will only show up when there are contextual operations
 *   for the `element-menu` available on the cell element.
 * - `breadcrumbs-menu`: When the cursor is placed in an element with contextual
 *   operations, then you will find this element in the breadcrumbs together
 *   with breadcrumbs menu.
 * - `structure-view`: You can find this menu in the outline sidebar for
 *   elements that are configured as {@link configureAsStructureViewItem}.
 * - `context-menu-in-review`: The right click mouse menu in the Fonto Review route.
 *   Activate this menu by setting the {@link ConfigurationValueTypes."enable-context-menu-in-review"}
 *   to true.
 *
 * @fontosdk importable
 */
export declare type ContextualOperation = {
    /**
     * The name of the operation to execute.
     *
     * @fontosdk
     */
    name: OperationName;
    /**
     * The operation data to pass to the operation.
     *
     * @fontosdk
     */
    operationData?: OperationData;
    /**
     * @remarks
     * The icon that is displayed before the label. This overrides the icon
     * provided by the operation (operation.icon).
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * @remarks
     * The label of the menu item. This overrides the label provided by the
     * operation (operation.label).
     *
     * @fontosdk
     */
    label?: string;
    /**
     * @remarks
     * The tooltip for the menu item. This overrides the tooltip provided by the
     * operation (operation.description).
     *
     * @fontosdk
     */
    tooltipContent?: string;
    /**
     * @remarks
     * Where the operations should be hidden from view in a certain context;
     * Possible values are 'context-menu', 'element-menu', 'breadcrumbs-menu',
     * 'structure-view' or 'context-menu-in-review'.
     *
     * @fontosdk
     */
    hideIn?: ('breadcrumbs-menu' | 'context-menu-in-review' | 'context-menu' | 'element-menu' | 'structure-view')[];
};
/**
 * @remarks
 * Defines a menu item that when hovered, shows a drop with menu items specified
 * by the given `contents`.
 *
 * The `contents` property can contain a list of 3 different types (of objects).
 *
 * - A {@link ContextualOperation} definition, which creates a menu item that
 *   when clicked, executes the specified operation.
 * - A {@link ContextualOperationMenuGroup} to group items in a section with a
 *   specified heading on top and a border below.
 * - This object, which creates a menu item that when hovered, will show a {@link
 *   FDS~Drop} with menu items / groups / other sub menu items as specified.
 *
 * The `hideIn` property describes in which views the operation is **not**
 * applicable. This is optional and defaults to hiding nowhere. Possible values
 * are 'context-menu', 'element-menu', 'breadcrumbs-menu', 'structure-view' and
 * 'context-menu-in-review'.
 *
 * - `context-menu`: The right click mouse menu, opens when the user right
 *   clicks on an element with contextual operations.
 * - `element-menu`: A menu configured by the {@link
 *   createElementMenuButtonWidget}. The `element-menu` is also by default on
 *   the table cell, but will only show up when there are contextual operations
 *   for the `element-menu` available on the cell element.
 * - `breadcrumbs-menu`: When the cursor is placed in an element with contextual
 *   operations, then you will find this element in the breadcrumbs together
 *   with breadcrumbs menu.
 * - `structure-view`: You can find this menu in the outline sidebar for
 *   elements that are configured as {@link configureAsStructureViewItem}.
 * - `context-menu-in-review`: The right click mouse menu in the Fonto Review route.
 *   Activate this menu by setting the {@link ConfigurationValueTypes."enable-context-menu-in-review"}
 *   to true.
 *
 * @fontosdk importable
 */
export declare type ContextualOperationMenuItemWithDrop = {
    /**
     * @remarks
     * The label of the sub menu item.
     *
     * @fontosdk
     */
    subMenuLabel: string;
    /**
     * @remarks
     * An icon that is shown before the label.
     *
     * @fontosdk
     */
    subMenuIcon?: FdsIconName;
    /**
     * @remarks
     * The items in the drop shown when hovering over this menu item.
     *
     * @fontosdk
     */
    contents: (ContextualOperation | ContextualOperationMenuGroup | ContextualOperationMenuItemWithDrop)[];
    /**
     * @remarks
     * Where the operations should be hidden from view in a certain context;
     * Possible values are 'context-menu', 'element-menu', 'breadcrumbs-menu',
     * 'structure-view' or 'context-menu-in-review'.
     *
     * @fontosdk
     */
    hideIn?: ('breadcrumbs-menu' | 'context-menu-in-review' | 'context-menu' | 'element-menu' | 'structure-view')[];
};
/**
 * @remarks
 * Defines a group of menu items in a visual section in the contextual menu,
 * indicated by the given heading at the top and a border at the bottom.
 *
 * The `contents` property can contain a list of 3 different types (of objects).
 *
 * - A {@link ContextualOperation} definition, which creates a menu item that
 *   when clicked, executes the specified operation.
 * - A {@link ContextualOperationMenuItemWithDrop} to create a menu item that
 *   when hovered, shows a drop with menu items specified by the given `contents`.
 * - This object, which creates a group of menu items in a visual section in the
 *   contextual menu.
 *
 * The `hideIn` property describes in which views the operation is **not**
 * applicable. This is optional and defaults to hiding nowhere. Possible values
 * are 'context-menu', 'element-menu', 'breadcrumbs-menu', 'structure-view' and
 * 'context-menu-in-review'.
 *
 * - `context-menu`: The right click mouse menu, opens when the user right
 *   clicks on an element with contextual operations.
 * - `element-menu`: A menu configured by the {@link
 *   createElementMenuButtonWidget}. The `element-menu` is also by default on
 *   the table cell, but will only show up when there are contextual operations
 *   for the `element-menu` available on the cell element.
 * - `breadcrumbs-menu`: When the cursor is placed in an element with contextual
 *   operations, then you will find this element in the breadcrumbs together
 *   with breadcrumbs menu.
 * - `structure-view`: You can find this menu in the outline sidebar for
 *   elements that are configured as {@link configureAsStructureViewItem}.
 * - `context-menu-in-review`: The right click mouse menu in the Fonto Review route.
 *   Activate this menu by setting the {@link ConfigurationValueTypes."enable-context-menu-in-review"}
 *   to true.
 *
 * @fontosdk importable
 */
export declare type ContextualOperationMenuGroup = {
    /**
     * @remarks
     * The text of the menu group heading.
     *
     * @fontosdk
     */
    menuGroupHeading?: string;
    /**
     * @remarks
     * An icon that is shown before the heading.
     *
     * @fontosdk
     */
    menuGroupIcon?: FdsIconName;
    /**
     * @remarks
     * The items in the group/section.
     *
     * @fontosdk
     */
    contents: (ContextualOperation | ContextualOperationMenuGroup | ContextualOperationMenuItemWithDrop)[];
    /**
     * @remarks
     * Where the operations should be hidden from view in a certain context;
     * Possible values are 'context-menu', 'element-menu', 'breadcrumbs-menu',
     * 'structure-view' or 'context-menu-in-review'.
     *
     * @fontosdk
     */
    hideIn?: ('breadcrumbs-menu' | 'context-menu-in-review' | 'context-menu' | 'element-menu' | 'structure-view')[];
};
/**
 * An object defining the mapping of a name to a {@link ContextualOperationSet}.
 *
 * ContextualOperationSets can be individually overriden for a node by
 * configuring one with the same name for a more specific selector.
 *
 * Specifying `null` instead of a `ContextualOperationSet` hides that set from
 * the context menu.
 *
 * Refer to the {@link ContextualOperationSet} type to learn more about the
 * shape of a single `ContextualOperationSet`.
 *
 * @fontosdk importable
 */
export declare type ContextualOperationSetByName = {
    /**
     * @fontosdk
     */
    [name: string]: ContextualOperationSet | null;
};
/**
 * A set of contextual operations.
 *
 * @fontosdk importable
 */
export declare type ContextualOperationSet = {
    /**
     * @remarks
     * The contextual operations in this set.
     *
     * @fontosdk
     */
    contextualOperations: (ContextualOperation | ContextualOperationMenuGroup | ContextualOperationMenuItemWithDrop)[];
    /**
     * @remarks
     * The priority of the set. The set with the highest priority will be at the
     * top of the contextual menu it is shown in.
     *
     * Note: The priority property can not make an ContextualOperationSet show
     * up above or below ContextualOperationSets of other elements.
     *
     * @fontosdk
     */
    priority: number;
};
