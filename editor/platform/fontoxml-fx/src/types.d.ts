import type { AriaAttributes, ComponentType, MouseEvent, MutableRefObject, ReactElement } from 'react';
import type { FdsIconName, FdsKey, FdsOnChangeCallback, FdsOnRefCallback, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { CvkPopoverData } from 'fontoxml-families/src/types';
import type { Operation, OperationData, OperationName, OperationState, OperationStepData } from 'fontoxml-operations/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @fontosdk importable
 */
export declare type FxUseOperationResult = {
    /**
     * @fontosdk
     */
    operation: Operation | null;
    /**
     * @fontosdk
     */
    operationState: OperationState;
    /**
     * @remarks
     * When called, executes the operation with the given operationName and
     * operationData.
     *
     * @returns A promise that resolves with the final combined step data,
     * or with undefined in case the operation encountered an error or was
     * cancelled (by the user, by cancelling out of a modal for example).
     *
     * @fontosdk
     */
    executeOperation(this: void, extraOperationData?: OperationStepData): Promise<OperationStepData | undefined>;
};
/**
 * @remarks
 * Whether or not the given component should tell the editor (content view) to take
 * back focus after its operation is done executing. By default this is has a value
 * of null and is then determined at render time: its true if the component is
 * placed inside the masthead or statusbar (including when used in drops or
 * popovers triggered from the masthead or statusbar) and false otherwise.
 *
 * Setting this prop to a value other than null or undefined forces that value for
 * all renders, regardless of where the component is rendered.
 *
 * @fontosdk importable
 */
export declare type FxFocusEditorWhenDone = boolean;
/**
 * @remarks
 * Set to true to render this component in a disabled state.
 *
 * Setting it to false does not (re)enable it if the associated operation(s) are
 * not enabled. This prevents users from executing operations that would cause
 * errors or even break the document.
 *
 * @fontosdk importable
 */
export declare type FxOperationIsDisabled = boolean;
/**
 * @remarks
 * The type of highlighting on the contextNode when the component is hovered. Use
 * the {@link NodeHighlightManager} to register a new highlight type.
 *
 * @fontosdk importable
 */
export declare type FxHoverHighlightType = string;
/**
 * @remarks
 * Set to true to render this component in a selected state.
 *
 * Setting it to false does not force to deselected it if the associated
 * operation(s) are active. This prevents users from getting
 * misleading/inconsistent information from the underlying system.
 *
 * If you never want to show the UI in a selected state for a particular operation,
 * you can make and use a custom operation instead which ends with a final custom
 * step that sets `operationState.active` to false. But breaking visual consistency
 * this way with the rest of the editor is strongly discouraged and should only be
 * used as a last resort.
 *
 * @fontosdk importable
 */
export declare type FxOperationIsSelected = boolean;
/**
 * @remarks
 * Add additional onClick callback. The callback is called when the user clicks on
 * the component and at the same time the operation is executed.
 *
 * @fontosdk importable
 */
export declare type FxOperationOnClickCallback = () => void;
/**
 * @remarks
 * An array of operations with properties. Each operation will at least define the
 * operation name. All other properties are there to add or override the original
 * operation.
 *
 * @fontosdk importable
 */
export declare type FxOperationConfig = {
    /**
     * @fontosdk
     */
    operationName: OperationName;
    /**
     * @fontosdk
     */
    operationData?: OperationData;
    /**
     * @remarks
     * Overrides the icon of the operation.
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * @remarks
     * Overrides the label of the operation.
     *
     * @fontosdk
     */
    label?: string;
    /**
     * @remarks
     * Overrides the disabled state of the operation (!operationState.enabled).
     *
     * @fontosdk
     */
    isDisabled?: boolean;
    /**
     * @remarks
     * Overrides the selected state of the operation (operationState.active).
     *
     * @fontosdk
     */
    isSelected?: boolean;
    /**
     * @remarks
     * Overrides the tooltip content of the operation (operation.description).
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * A convenience typing for props received by React components when used as a modal.
 *
 * @remarks
 * This typing will inform your IDE that the `data`, `submitModal` and `cancelModal` props are
 * received with the shape of operation data as specified using its type parameters.
 *
 * The first type parameter represents the operation data that you expect Fonto to pass into
 * the modal as the `data` prop. This operation data is ultimately decided by operation steps
 * preceding the modal step of the operation being executed.
 *
 * The second type parameter represents the operation data your modal will export to succeeding
 * operation steps.
 *
 * For example, when creating a new component intended as a modal that does not receive any
 * operation data:
 *
 * ```tsx
 * const MyModal: FunctionComponent<
 *     ModalProps
 * > = ({ submitModal, cancelModal, data }) => {
 *     // data is typed as an empty object
 *     // submitModal is typed as (newData: {}) => void;
 *     // cancelModal is typed as () => void;
 *     return (
 *         <Modal size="m" isFullHeight>
 *             ...
 *         </Modal>
 *     );
 * };
 * ```
 *
 * In a more elaborate example, a modal that does expect some operation data, typed using both
 * generic type parameters on `ModalProps`:
 *
 * ```tsx
 * const MyModal: FunctionComponent<
 *     ModalProps<
 *         // The operation data expected on the "data" prop:
 *         { modalTitle: string },
 *         // The operation data expected to be sent out via the submitModal prop:
 *         { hasAgreedToTermsOfService: boolean }
 *     >
 * > = ({ submitModal, cancelModal, data }) => {
 *     return (
 *         <Modal size="m" isFullHeight>
 *             <ModalHeader title={data.modalTitle || 'My typed modal'} />
 *             <ModalBody>
 *                 ...
 *             </ModalBody>
 *             <ModalFooter>
 *                 <Button
 *                     type="primary"
 *                     label="Agree to terms of service"
 *                     onClick={() => submitModal({
 *                         hasAgreedToTermsOfService: true
 *                     })}
 *                 />
 *             </ModalFooter>
 *         </Modal>
 *     );
 * };
 * ```
 *
 * @fontosdk importable
 */
export declare type ModalProps<
/**
 * @remarks
 * Represents the operation data received by this modal via the `data` prop.
 */
ImportedOperationData extends OperationStepData = {
    /**
     * @fontosdk
     */
    [key: string]: never;
}, 
/**
 * @remarks
 * Represents the operation data exported from this modal via the first
 * argument when calling the `submitModal` function prop.
 */
ExportedOperationData extends OperationStepData = {
    /**
     * @fontosdk
     */
    [key: string]: never;
}> = {
    /**
     * @remarks
     * Close the modal and cancel the operation in which the modal was invoked.
     *
     * @fontosdk
     */
    cancelModal(): void;
    /**
     * @remarks
     * Function prop used to close the modal and continue to the next operation
     * step, with the operation data that was passed along. Type the exported
     * operation data further by using the second type parameter on `ModalProps`.
     *
     * @fontosdk
     */
    submitModal(stepData: ExportedOperationData): void;
    /**
     * @remarks
     * The operation data expected by this modal. Type this object further by
     * using the first type parameter of `ModalProps`.
     *
     * Note that the system assumes all received `data` properties are optional:,
     * This should encourage you to check the expected `data` properties are
     * actually received, because your modal may be invoked from places that
     * do not guarantee all expected operation data is there.
     *
     * @fontosdk
     */
    data: Partial<ImportedOperationData>;
};
/**
 * A convenience typing for props received by React components when used as a popover.
 *
 * @remarks
 * This typing will inform your IDE that the `data`, and `togglePopover` props are
 * received with the shape of additional data as specified using its type parameter.
 *
 * The additional data passed into a popover is ultimately decided by the CVK option
 * `popoverData` that accompanies the `popoverComponentName` option on most CVK families.
 *
 * For example:
 *
 * ```tsx
 * const MyPopover: FunctionComponent<
 *     PopoverProps<{ popoverTitle: string }>
 * > = ({ togglePopover, data }) => {
 *     // togglePopover is typed as a function
 *     // data is typed as { popoverTitle: string, isReadOnly: boolean }
 *     return (
 *         <Popover>
 *             <PopoverHeader title={ data.popoverTitle } />
 *             <PopoverBody>
 *                 <p>Et cetera.</p>
 *             </PopoverBody>
 *         </Popover>
 *     );
 * };
 * ```
 *
 * @fontosdk importable
 */
export declare type PopoverProps<Data extends CvkPopoverData = {
    /**
     * @fontosdk
     */
    [key: string]: never;
}> = {
    /**
     * @remarks
     * A function with which you can programmatically close the popover again. The user will
     * always be able to close the popover by clicking outside it as well.
     *
     * @fontosdk
     */
    togglePopover(): void;
    /**
     * @remarks
     * The extra information passed to this popover via your CVK configuration. See also the
     * {@link PopoverData | popoverData} CVK option.
     *
     * @fontosdk
     */
    data: Data & {
        /**
         * @remarks
         * This property indicates if the popover is opened in a read-only context
         * such as when a node is configured as readonly, in Fonto Document History or in a document
         * preview. Depending on the value of this prop you can choose to hide or show certain
         * interactive UI elements.
         *
         * @fontosdk
         */
        isReadOnly: boolean;
        /**
         * @remarks
         * This property indicates whether the popover is opened in a read-only view. This will
         * return true for document preview modals, but false in the editable content view.
         *
         * Use this property to show or hide UI elements that only work in the content view (such as
         * replacing a readonly node for example).
         *
         * @fontosdk
         */
        isViewReadOnly: boolean;
        /**
         * @fontosdk
         */
        contextNodeId: NodeId;
        /**
         * @fontosdk
         */
        hierarchyNodeId: HierarchyNodeId;
    };
};
/**
 * The remote identifier of a profile.
 *
 * @fontosdk
 */
export declare type ProfileId = string;
/**
 * @fontosdk importable
 */
export declare type FxEditorMastheadTab = {
    /**
     * @remarks
     * The react component that contains the {@link MastheadToolbar} for this tab.
     *
     * @fontosdk
     */
    content: ReactElement;
    /**
     * @remarks
     * Each tab should get an unique indentifier.
     *
     * @fontosdk
     */
    id: number | string;
    /**
     * @remarks
     * Determines if this tab should be highlighted (if it is visible).
     *
     * @fontosdk
     */
    isHighlightedTab?: boolean;
    /**
     * @remarks
     * Determines when this tab should be highlighted (if it is visible). The query
     * will be started from the {@link SelectionManager#getSelectedElement | selected
     * element} and should return a boolean.
     *
     * @fontosdk
     */
    isHighlightedTabQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * Determines when this tab should be visible. The query will be started from the
     * {@link SelectionManager#getSelectedElement | selected element} and should return
     * a boolean.
     *
     * @fontosdk
     */
    isVisibleTabQuery?: XPathQuery | XQExpression;
    /**
     * @remarks
     * The name of the tab that will be displayed above the toolbar.
     *
     * @fontosdk
     */
    label: string;
};
/**
 * @remarks
 * An item used in {@link FxVirtualForest}, which may or may not have
 * children which are also `FxVirtualForestItem`s. Each item must at least
 * have an id property to serve as a unique id. The name of the id property
 * is the one set using the `itemKeyToUseAsId` prop on
 * {@link FxVirtualForest}, or `id` if the prop has not been set.
 *
 * @fontosdk importable
 */
export declare type FxVirtualForestItem = {
    /**
     * @fontosdk
     */
    children?: FxVirtualForestItem[];
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
/**
 * @remarks
 * A callback that is called whenever a rendered forest item is clicked.
 *
 * @fontosdk importable
 *
 * @param item - The clicked forest item.
 */
export declare type FxOnVirtualForestItemClickCallback = (item: FxVirtualForestItem) => void;
/**
 * @fontosdk importable
 */
export declare type FxRenderVirtualForestItemCallbackParameters = {
    /**
     * {@inheritDoc fds/types#FdsKey}
     *
     * @fontosdk
     */
    key: FdsKey;
    /**
     * @remarks
     * A boolean that indicates the current collapsed state.
     *
     * @fontosdk
     */
    isCollapsed: boolean;
    /**
     * {@inheritDoc FxVirtualForestItem}
     *
     * @fontosdk
     */
    item: FxVirtualForestItem;
    /**
     * @remarks
     * The level of the items within the forest.
     *
     * @fontosdk
     */
    level: number;
    /**
     * @remarks
     * A callback that should be called whenever the item should be
     * remeasured.
     *
     * The initial measurement is done automatically if you
     * implement the onRef callback as described below. If whatever you
     * render does not change it height, you don't have to call this
     * callback.
     *
     * @fontosdk
     */
    measureItem(): void;
    /**
     * {@inheritDoc FxOnVirtualForestItemClickCallback}
     *
     * @fontosdk
     */
    onClick: FxOnVirtualForestItemClickCallback;
    /**
     * @remarks
     * A callback that is called whenever the collapsable state changes.
     *
     * @fontosdk
     */
    onIsCollapsedChange(isCollapsed: boolean): void;
    /**
     * @remarks
     * Make sure to pass this callback prop through to whatever
     * component you return in this function.
     *
     * Eg. if you return/render a {@link Card}, make sure you do:
     * `<Card onRef={onRef}>`. This ensures the component is measured by
     * VirtualList after it renders. This helps FxVirtualForest in more
     * accurately scrolling items into view and determining the size of
     * the scroll bar. If whatever you render changes it height
     * dynamically, make sure to call measureItem after the new height is
     * applied.
     *
     * See {@link fds/types#FdsOnRefCallback} for more information on
     * refs.
     *
     * @fontosdk
     */
    onRef: FdsOnRefCallback;
};
