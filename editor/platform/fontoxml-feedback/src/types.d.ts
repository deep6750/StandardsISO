import type { ComponentType, MutableRefObject } from 'react';
import type { FdsFormFeedbackByName, FdsFormValueByName, FdsIconName, FdsTooltipContent } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { FontoNode, FontoRange } from 'fontoxml-dom-utils/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import type { XPathQuery, XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type FeedbackContextType from './FeedbackContextType';
import type ReviewAnnotationStatus from './ReviewAnnotationStatus';
import type ReviewBusyState from './ReviewBusyState';
import type ReviewProposalState from './ReviewProposalState';
import type ReviewRecoveryOption from './ReviewRecoveryOption';
import type ReviewReplyStatus from './ReviewReplyStatus';
import type ReviewTargetType from './ReviewTargetType';
/**
 * @remarks
 * Preferably use the specific targeted annotation registration APIs. Find them
 * at {@link registerTextRangeReviewAnnotationType}, {@link
 * registerPublicationReviewAnnotationType} and {@link
 * registerObjectReviewAnnotationType}.
 *
 * @fontosdk importable
 */
export declare type ReviewAnnotationType = {
    /**
     * @remarks
     * The icon of this review annotation type. E.g. 'pencil-square-o'.
     *
     * @fontosdk
     */
    icon: FdsIconName;
    /**
     * @remarks
     * The human readable name of this type of annotation. The icon and label are used
     * in the context menu shown when highlighting something in the content-view on the
     * /review route, and in the {@link InsertReviewAnnotationDropButton} component.
     *
     * @fontosdk
     */
    label: string;
    /**
     * @remarks
     * This determines the order of context menu and insert comment drop menu items. A
     * higher priority means it is displayed first (on the left or on top).
     *
     * @fontosdk
     */
    priority: number;
    /**
     * @remarks
     * A component (definition) that will be rendered inside a {@link Card} for
     * every annotation visible, depending on the current filter. It is used on both
     * the editor sidebar and the /review route.
     *
     * @fontosdk
     */
    CardContentComponent: ComponentType<ReviewCardContentComponentProps>;
    /**
     * @remarks
     * Sets a keyboard listener that inserts a review annotation of this particular
     * type when a particular combination is pressed. Please note that browser
     * keybindings and OS keybindings are reserved and will take precedence over
     * any keybinding you will configure for Fonto.
     *
     * @fontosdk
     */
    keyBinding: string;
    /**
     * @remarks
     * If you want to use a different key binding on OSX, eg. cmd instead of ctrl,
     * this overrides the regular keyBinding.
     *
     * @fontosdk
     */
    osxKeyBinding?: string;
    /**
     * @remarks
     * The tooltip used on the menu item for inserting feedback of this type.
     * If only publication feedback types can be inserted based on the current position,
     * this is prepended with "Unable to comment on selection. ".
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * Options for a text range review annotation type. Registration API: {@link
 * registerTextRangeReviewAnnotationType}.
 *
 * @fontosdk importable
 */
export declare type TextRangeReviewAnnotationOptions = ReviewAnnotationType & {
    /**
     * @remarks
     * Selector that indicates whether this review annotation type is enabled for the
     * selected element in Fonto.
     *
     * Needs to return an xs:boolean or a value that can be cast to an xs:boolean.
     *
     * Note that this selector does not get a context node passed in. Use e.g. the
     * {@link fonto:selection-common-ancestor} XPath to do things based on the selected document.
     *
     * @fontosdk
     */
    enabledSelector?: XPathTest | XQExpression;
};
/**
 * @remarks
 * Options for a publication level review annotation type. Registration API: {@link
 * registerPublicationReviewAnnotationType}.
 *
 * @fontosdk importable
 */
export declare type PublicationReviewAnnotationOptions = ReviewAnnotationType & {
    /**
     * @remarks
     * Selector that indicates whether this review annotation type is enabled for the
     * selected element in Fonto.
     *
     * Needs to return an xs:boolean or a value that can be cast to an xs:boolean.
     *
     * Note that this selector does not get a context node passed in. Use e.g. the
     * {@link fonto:selection-common-ancestor} XPath to do things based on the selected document.
     *
     * @fontosdk
     */
    enabledSelector?: XPathTest | XQExpression;
};
/**
 * @remarks
 * Options for an object level review annotation type. Registration API: {@link
 * registerObjectReviewAnnotationType}.
 *
 * @fontosdk importable
 */
export declare type ObjectReviewAnnotationOptions = ReviewAnnotationType & {
    /**
     * @remarks
     * Selector that indicates whether this review annotation type is enabled for the
     * selected element in Fonto.
     *
     * Needs to return an xs:boolean or a value that can be cast to an xs:boolean.
     *
     * @fontosdk
     */
    enabledSelector: XPathTest | XQExpression;
};
/**
 * @remarks
 * The Reply identifier type.
 *
 * @fontosdk importable
 */
declare type ReviewReplyId = string;
/**
 * @remarks
 * This page describes the props Fonto passes to your card content component.
 *
 * @fontosdk importable
 */
export declare type ReviewCardContentComponentProps = {
    /**
     * @remarks
     * Where the card is rendered. Use this to change which information is shown
     * in the card based on where it is used.
     *
     * @fontosdk
     */
    context: FeedbackContextType;
    /**
     * @remarks
     * When rendering your configured card content component inside a balloon,
     * at certain moments this ref will be focused automatically by the system.
     * Pass this to the primary input depending on the state of the card.
     * Eg. pass it to the first input when the card is being added/created.
     * This will then automatically focus that input when the user makes a comment
     * of a certain type that uses your card content component.
     *
     * When the card is not rendered in a balloon, eg in the feedback batch
     * share modal, this focusableRef will be set to null and is not used.
     *
     * @fontosdk
     */
    focusableRef?: MutableRefObject<HTMLElement>;
    /**
     * @remarks
     * Whether or not the annotation is included in the batch of annotations to
     * share.
     *
     * In the reference configuration, this is used as the value of the
     * checkbox displayed in the card when the context is FeedbackContextType.EDITOR_SHARING
     * OR the context is FeedbackContextType.REVIEW_SHARING.
     *
     * @fontosdk
     */
    isSelectedToShare: boolean;
    /**
     * @remarks
     * A collection of data and states for one annotation and its replies.
     *
     * @fontosdk
     */
    reviewAnnotation: ReviewAnnotation;
    /**
     * @remarks
     * When pressing the "Edit" button, call this callback.
     *
     * This sets reviewAnnotation.busyState to {@link ReviewBusyState} EDITING which
     * should trigger your card to display the edit form.
     *
     * @fontosdk
     */
    onReviewAnnotationEdit(): void;
    /**
     * @remarks
     * When pressing the "Ok" button in an error state of an error with error.recovery
     * set to {@link ReviewRecoveryOption} ACKNOWLEDGEABLE, call this callback.
     *
     * This removes the annotation from the list of cards in the front-end, in the
     * CMS the annotation is usually already "removed" (actually, "archived") whenever
     * this type or error occurs.
     *
     * @fontosdk
     */
    onReviewAnnotationErrorAcknowledge(): void;
    /**
     * @remarks
     * When pressing the "Cancel" button in an annotation (add, edit or resolve) form,
     * call this callback.
     *
     * This sets the busyState to {@link ReviewBusyState} IDLE which should
     * trigger your card to display the annotation content instead of the annotation
     * (add, edit or resolve) form.
     *
     * @fontosdk
     */
    onReviewAnnotationFormCancel(): void;
    /**
     * @remarks
     * When pressing the "Save" button in an annotation (add, edit or resolve)
     * form, call this callback with the valueByName mapping directly from your
     * (FDS) {@link Form}. The given valueByName mapping will be stored as-is in
     * the metadata or the resolvedMetadata in case of the resolve form.
     *
     * This submits the data of the form to the CMS.
     *
     * While the data is submitted, isLoading is set to true and after the request
     * completes, isLoading is set to false again and the busyState is updated to
     * {@link ReviewBusyState} IDLE.
     *
     * @fontosdk
     */
    onReviewAnnotationFormSubmit(valueByName: FdsFormValueByName): void;
    /**
     * @remarks
     * When pressing the "Refresh" button in an error state of an error with
     * recovery set to {@link ReviewRecoveryOption} REFRESHABLE, call this callback.
     *
     * This gets new data from the CMS which could potentially solve the current
     * error state.
     *
     * @fontosdk
     */
    onReviewAnnotationRefresh(): void;
    /**
     * @remarks
     * When pressing the "Remove" menu item, call this callback.
     *
     * This sends an edit request to the CMS to set the status to
     * {@link ReviewAnnotationStatus} ARCHIVED.
     *
     * @fontosdk
     */
    onReviewAnnotationRemove(): void;
    /**
     * @remarks
     * When pressing the "Resolve" button, call this callback. This sets the
     * {@link busyState} to BusyState RESOLVING which should trigger your card
     * to display the resolve form.
     *
     *
     * @fontosdk
     */
    onReviewAnnotationResolve(): void;
    /**
     * @remarks
     * When pressing the "Share" button, call this callback.
     *
     * This sets the status to {@link ReviewAnnotationStatus} SHARED and sends it to
     * the CMS. While the data is submitted, isLoading is set to true and after
     * the request completes, isLoading is set to false again and the busyState
     * is updated to {@link ReviewBusyState} IDLE.
     *
     * @fontosdk
     */
    onReviewAnnotationShare(): void;
    /**
     * @remarks
     * When toggling the share checkbox for batch sharing, call this callback.
     *
     * This toggles the isSelectedToShare property on an annotation and does not update
     * the CMS yet (the CMS is updated when the user presses the "Share comments"
     * button in the sharing sidebar).
     *
     * @fontosdk
     */
    onReviewAnnotationShareAddRemoveToggle(): void;
    /**
     * @remarks
     * When pressing the "created context" text link, call this callback.
     *
     * This opens a modal with the revision of the document when the current annotation was
     * created and a card for the annotation in its current state with its current data.
     *
     * @fontosdk
     */
    onReviewAnnotationShowInCreatedContext(): void;
    /**
     * @remarks
     * When pressing the "resolved context" text link, call this callback.
     *
     * This opens a modal with the revision of the document when the current annotation was
     * resolved and a card for the annotation in its current state with its current data.
     *
     * @fontosdk
     */
    onReviewAnnotationShowInResolvedContext(): void;
    /**
     * @remarks
     * When triggering the "unshare" action, call this callback.
     *
     * This sets the status to {@link ReviewAnnotationStatus} PRIVATE and sends it to
     * the CMS. While the data is submitted, isLoading is set to true and after
     * the request completes, isLoading is set to false again and the busyState
     * is updated to {@link ReviewBusyState} IDLE.
     *
     * @fontosdk
     */
    onReviewAnnotationUnshare(): void;
    /**
     * @remarks
     * When pressing the "merge proposal" button, call this callback.
     *
     * This merges the proposed change into the content. The button associated to
     * this callback is only useful in the editor route. This property can be
     * passed to the {@link ReviewAnnotationAcceptProposalButton}. It uses the
     * proposedChange property of the metadata object to do this. Model your data
     * like this to enable the feature. For more information, see
     * {@link https://documentation.fontoxml.com/latest/configure-change-proposals-887a81f87b07 | Configure change proposals}.
     *
     * @fontosdk
     */
    onProposalMerge(): Promise<void>;
    /**
     * @remarks
     * When pressing the "Reply" button, call this callback; this creates a new stub
     * reply at the end (bottom) of the replies array with its {@link busyState} set
     * to BusyState ADDING, which should trigger the card to display the (add) reply form.
     *
     * @fontosdk
     */
    onReplyAdd(): void;
    /**
     * @remarks
     * When pressing the "Edit" menu item, call this callback; this sets {@link busyState}
     * on the reply to BusyState EDITING, which should trigger the card to display the (edit)
     * reply form.
     *
     * @fontosdk
     */
    onReplyEdit(replyId: ReviewReplyId): void;
    /**
     * @remarks
     * When pressing the "Cancel" button of the reply (add or edit) form, call this
     * callback.
     *
     * This resets busyState on the reply back to {@link ReviewBusyState} IDLE,
     * which should trigger your card to display the reply content instead of the
     * reply (add or edit) form for the current reply.
     *
     * @fontosdk
     */
    onReplyFormCancel(replyId: ReviewReplyId): void;
    /**
     * @remarks
     * When pressing the "Save" button in an reply (add or edit) form, call this
     * callback with the valueByName mapping directly from your (FDS) {@link Form}.
     * The given valueByName mapping will be stored as-is in the reply's metadata property.
     *
     * This submits the data of the form to the CMS.
     *
     * While the data is submitted, isLoading on the reply is set to true and after
     * the request completes, isLoading is set to false again and the busyState is
     * updated to {@link ReviewBusyState} IDLE.
     *
     * @fontosdk
     */
    onReplyFormSubmit(replyId: ReviewReplyId, valueByName: FdsFormValueByName): void;
    /**
     * @remarks
     * When pressing the "Hide" button in an error state of a reply with an error
     * with recovery set to {@link ReviewRecoveryOption} ACKNOWLEDGEABLE, call this callback.
     *
     * This removes the reply from the list of replies in the front-end, in the CMS
     * the reply is usually already "removed" (actually, "archived") whenever this
     * type or error occurs.
     *
     * @fontosdk
     */
    onReplyErrorHide(replyId: ReviewReplyId): void;
    /**
     * @remarks
     * When pressing the "Refresh" button in an error state of a reply with an
     * error with recovery set to {@link ReviewRecoveryOption} REFRESHABLE, call this
     * callback.
     *
     * This gets new data from the CMS which could potentially solve the current error state.
     *
     * @fontosdk
     */
    onReplyRefresh(replyId: ReviewReplyId): void;
    /**
     * @remarks
     * When pressing the "Remove" menu item, call this callback. This sends an
     * edit request to the CMS to set the reply status to {@link ReviewReplyStatus} ARCHIVED.
     *
     * @fontosdk
     */
    onReplyRemove(replyId: ReviewReplyId): void;
};
/**
 * @remarks
 * The reviewAnnotation type.
 *
 * @fontosdk importable
 */
export declare type ReviewAnnotation = {
    /**
     * @remarks
     * The unique identifier of this annotation, set by the CMS after creating
     * it, which happens after calling onReviewAnnotationFormSubmit in the
     * annotation add/create form.
     *
     * @fontosdk
     */
    id: string;
    /**
     * @remarks
     * The author of this annotation.
     *
     * @fontosdk
     */
    author: ReviewAuthor;
    /**
     * @remarks
     * The current form state of the annotation.
     *
     * Whenever this is set to something other that {@link ReviewBusyState} IDLE,
     * this means either an appropriate form should be shown for the current annotation.
     * Or, if isLoading is also true, the form is being submitted and a loading state
     * visualization is needed (like a spinner).
     *
     * Some states do not use a form, like {@link ReviewBusyState} REFRESHING, in that
     * case busyState is used to detect which state message to show in the loading
     * visualization.
     *
     * See the source of
     * {@link https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/ui/comment/CommentCardContent.tsx | CommentCardContent.tsx} and/or
     * {@link https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/ui/proposal/ProposalCardContent.tsx | ProposalCardContent.tsx}
     * in the reference configuration for more information.
     *
     * Also disable any other state change / data submission UI during a non-idle busyState,
     * to prevent race conditions together with the CMS. See the
     * {@link https://github.com/FontoXML/fontoxml-review-reference-configuration | source code}
     * for more information.
     *
     * @fontosdk
     */
    busyState: ReviewBusyState;
    /**
     * @remarks
     * Errors occur either as a result of a form submission or when the latest
     * annotations are periodically retrieved from the CMS (this happens
     * automatically).
     *
     * In the second case the user might not be engaged with
     * that particular annotation, therefore a more prominent error state might
     * be considered.
     *
     * If error is set and busyState is not {@link ReviewBusyState} IDLE,
     * consider displaying the error inline with the appropriate form for the
     * busyState.
     *
     * If this is set and the busyState is set to {@link ReviewBusyState} IDLE,
     * consider displaying the error state instead of the normal content,
     * drawing more attention to it.
     *
     * @fontosdk
     */
    error?: ReviewAnnotationError;
    /**
     * @remarks
     * True while data is being submitted to the CMS.
     *
     * Use this to indicate loading states (spinners etc.). This works together
     * with busyState.
     *
     * @fontosdk
     */
    isLoading: boolean;
    /**
     * @remarks
     * If this is false, display a text link (or a button) to call
     * onReviewAnnotationShowInCreatedContext to display the revision of the
     * document when the current annotation was created, inside a {@link Modal}.
     *
     * @fontosdk
     */
    isCreatedDocumentRevisionLoaded?: boolean;
    /**
     * @remarks
     * Whether or not the annotation is selected.
     *
     * If this is true, the matching squiggle in the content will also be
     * displayed in its selected state.
     *
     * The (FDS) {@link Card} is rendered by default and is also automatically displayed
     * in its selected state (yellow background and border) based on this property,
     * this cannot be customized.
     *
     * @fontosdk
     */
    isSelected: boolean;
    /**
     * @remarks
     * A mapping of a form component id/name to its current value or default value.
     *
     * This starts out as an empty object for (the first render of) an annotation
     * that is newly added.
     *
     * It is filled by initializing the annotation (add) form. It is pre-filled
     * when editing a pre-existing annotation.
     *
     * Whatever you put in here while submitting the annotation form (using
     * onReviewAnnotationFormSubmit), is send to the CMS as-is.
     *
     * @fontosdk
     */
    metadata: ReviewMetadata;
    /**
     * @remarks
     * The text contained in the original selection that was made while creating
     * the annotation.
     *
     * This is useful to create some sort of a diff between the original content
     * and proposed new content, see the example "proposal" annotation type in
     * the {@link https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/ui/proposal/ProposalCardContent.tsx#L185-L189 | source code}.
     *
     * @fontosdk
     */
    originalText: string;
    /**
     * @remarks
     * This property reflects the proposal state for this annotation.
     *
     * See {@link https://documentation.fontoxml.com/latest/configure-change-proposals-887a81f87b07 | Configure change proposals}
     * for more information.
     *
     * @fontosdk
     */
    proposalState?: ReviewProposalState;
    /**
     * @remarks
     * Whether or not a target is found in the (currently displayed revision of
     * the) document in which this annotation was created.
     *
     * A target means the location of the text that was selected while creating
     * the annotation.
     *
     * @fontosdk
     */
    targetFoundForRevision?: boolean;
    /**
     * @remarks
     * The list of replies on this annotation.
     *
     * @fontosdk
     */
    replies: ReviewReply[];
    /**
     * @remarks
     * A mapping of a form component id/name to its current value or default value.
     *
     * It is initially unset for unresolved annotations.
     * It is set and filled by initializing the annotation (resolve) form.
     *
     * Whatever you put in here while submitting the annotation resolve form
     * (using onReviewAnnotationFormSubmit), is send to the CMS as-is.
     *
     * @fontosdk
     */
    resolvedMetadata?: ReviewMetadata;
    /**
     * @remarks
     * The user who was logged in while resolving the annotation, as determined
     * by the CMS when an annotation is edited with a status set to
     * {@link ReviewAnnotationStatus} RESOLVED.
     *
     * @fontosdk
     */
    resolvedAuthor?: ReviewAuthor;
    /**
     * @remarks
     * An ISO-8601 timestamp indicating when this annotation was resolved.
     *
     * This can be passed to a JavaScript Date object directly or used with
     * fontoxml-localization to make the timestamp translatable and format it at
     * the same time.
     *
     * @fontosdk
     */
    resolvedTimestamp?: string;
    /**
     * @remarks
     * The status of the annotation.
     *
     * Note: The status of an annotation is set to {@link ReviewAnnotationStatus} ARCHIVED
     * when the user presses the "Remove" menu item. An edit request is send to the
     * CMS to set the annotation's status to {@link ReviewAnnotationStatus} ARCHIVED.
     * This is for auditing purposes; data should never be deleted from the CMS.
     *
     * The status is displayed as a {@link Chip} on the card and indicate a basic
     * 'workflow' step/state.
     *
     * Currently, an annotation has to be shared before the "Resolve" button is shown.
     *
     * The "Remove" menu item is only shown if it is still private.
     *
     * This can be changed in your own custom card UI/UX.
     *
     * It's an (optional) responsibility of the CMS to filter out any archived
     * annotations or private annotations that do not belong to the currently logged
     * in user (which is implemented as such by Fonto's dev-cms).
     *
     * @fontosdk
     */
    status: ReviewAnnotationStatus;
    /**
     * @remarks
     * An ISO-8601 timestamp indicating when this annotation was created.
     *
     * This can be passed to a JavaScript Date object directly or used with
     * fontoxml-localization to make the timestamp translatable and format it at
     * the same time.
     *
     * @fontosdk
     */
    timestamp: string;
    /**
     * @remarks
     * When an annotation is created, this is set to the id of the registered
     * annotation type.
     *
     * @fontosdk
     */
    type: string;
    /**
     * @remarks
     * The revision identifier of this annotation. Changes on updates in the CMS.
     *
     * @fontosdk
     */
    revisionId: string;
    /**
     * @remarks
     * The document identifier this annotation belongs to.
     *
     * @fontosdk
     */
    documentId: RemoteDocumentId;
    /**
     * @remarks
     * The document revision id on which this annotation is created.
     *
     * @fontosdk
     */
    createdDocumentRevisionId: string;
    /**
     * @remarks
     * Whether the document revision id in which the annotation was resolved is loaded.
     *
     * @fontosdk
     */
    isResolvedDocumentRevisionLoaded: boolean;
    /**
     * @remarks
     * The document revision id in which the annotation was resolved.
     *
     * @fontosdk
     */
    resolvedDocumentRevisionId: string;
    /**
     * @remarks
     * The targets stored for this annotation.
     *
     * @fontosdk
     */
    targets: (ReviewObjectTarget | ReviewPublicationTarget | ReviewTextRangeTarget)[];
};
/**
 * @remarks
 * The error type.
 *
 * @fontosdk importable
 */
export declare type ReviewAnnotationError = {
    /**
     * @remarks
     * An error message provided by the fontoxml-feedback addon (can be translated
     * with fontoxml-localization).
     *
     * @fontosdk
     */
    message: string;
    /**
     * @remarks
     * What recovery option is available.
     *
     * Use this to determine what buttons to render (and couple to the appropriate
     * callbacks, onReviewAnnotation* onReply*).
     *
     * @fontosdk
     */
    recovery: ReviewRecoveryOption;
};
/**
 * @remarks
 * The base target type.
 *
 * Refer to the specific {@link ReviewTextRangeTarget}, {@link ReviewObjectTarget} and {@link ReviewPublicationTarget}
 * for more info.
 *
 * @fontosdk importable
 */
export declare type ReviewTarget = {
    /**
     * @remarks
     * The identifier of the document revision corresponding with the target.
     *
     * @fontosdk
     */
    revisionId: string;
    /**
     * @remarks
     * The type of the target.
     *
     * @fontosdk
     */
    type: ReviewTargetType;
};
/**
 * @remarks
 * A text range target.
 *
 * @fontosdk importable
 */
export declare type ReviewTextRangeTarget = ReviewTarget & {
    /**
     * @remarks
     * The XPath query to the start container.
     *
     * @fontosdk
     */
    startContainerQuery: XPathQuery;
    /**
     * @remarks
     * The offset within the start container.
     *
     * @fontosdk
     */
    startOffset: number;
    /**
     * @remarks
     * The XPath query to the end container.
     *
     * @fontosdk
     */
    endContainerQuery: XPathQuery;
    /**
     * @remarks
     * The offset within the end container.
     *
     * @fontosdk
     */
    endOffset: number;
};
/**
 * @remarks
 * An object target.
 *
 * @fontosdk importable
 */
export declare type ReviewObjectTarget = ReviewTarget & {
    /**
     * @remarks
     * The XPath query to the element this target is pointing to.
     *
     * @fontosdk
     */
    query: XPathQuery;
};
/**
 * @remarks
 * A target pointing to a publication.
 *
 * @fontosdk importable
 */
export declare type ReviewPublicationTarget = ReviewTarget;
/**
 * @remarks
 * The Metadata type.
 *
 * @fontosdk importable
 */
export declare type ReviewMetadata = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
/**
 * @remarks
 * The Author type.
 *
 * @fontosdk importable
 */
export declare type ReviewAuthor = {
    /**
     * @remarks
     * The id of the user who was logged in while creating the annotation, as
     * determined by the CMS when an annotation is created. This should match
     * the id of the logged in user (at the time) as seen in the scope URL query
     * variable. It can be used by the UI to show a special "You" label instead
     * of the author's displayName.
     *
     * @fontosdk
     */
    id: string;
    /**
     * @remarks
     * The human readable name of the user who was logged in while creating the
     * annotation, as determined by the CMS when it is created.
     *
     * @fontosdk
     */
    displayName: string;
    /**
     * @remarks
     * The identifier of the role of the user who was logged in while creating the
     * annotation, as determined by the CMS when it is created.
     *
     * @fontosdk
     */
    roleId: string;
};
/**
 * @remarks
 * The Reply type.
 *
 * @fontosdk importable
 */
export declare type ReviewReply = {
    /**
     * @remarks
     * The unique identifier of this reply, set by the CMS after creating the
     * reply, which happens after calling onReplyFormSubmit in the reply add form.
     *
     * @fontosdk
     */
    id: ReviewReplyId;
    /**
     * @remarks
     * The state of the reply.
     *
     * Can be one of: {@link ReviewBusyState} ADDING, EDITING, IDLE or REMOVING for a reply.
     *
     * Whenever this is set to something other that {@link ReviewBusyState} IDLE, this
     * means either an appropriate form should be shown for the current reply.
     * Or, if isLoading is also true, the form is being submitted and a loading
     * state visualization is needed (like a spinner).
     *
     * Note: some states do not use a form, like {@link ReviewBusyState} REMOVING, in
     * that case busyState is used to detect which state message to show in the
     * loading visualization.
     *
     * See the source of
     * {@link https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/ui/shared/Replies.tsx | Replies.tsx}
     * for more information.
     *
     * Also disable any other state change / data submission UI during a non-idle
     * busyState, to prevent race conditions together with the CMS.
     *
     * @fontosdk
     */
    busyState?: ReviewBusyState;
    /**
     * @remarks
     * Errors occur either as a result of a form submission or when the latest
     * annotations and replies are periodically retrieved from the CMS
     * (this happens automatically).
     *
     * In the second case the user might not be engaged with that particular
     * annotation reply, therefore a more prominent error state might be considered.
     *
     * If error is set and busyState is not {@link ReviewBusyState} IDLE, consider
     * displaying the error inline with the appropriate form for the busyState.
     *
     * If error is set and the busyState is set to {@link ReviewBusyState} IDLE, consider
     * displaying the error state instead of the normal content, drawing more attention to it.
     *
     * @fontosdk
     */
    error?: ReviewAnnotationError;
    /**
     * @remarks
     * True while data is being submitted to the CMS, use this to indicate
     * loading states (spinners etc.).
     *
     * This works together with busyState.
     *
     * @fontosdk
     */
    isLoading?: boolean;
    /**
     * @remarks
     * A mapping of a form component id/name to its current value or default value.
     *
     * This starts out as an empty object for (the first render of) a reply that
     * is newly added.
     *
     * It is filled by initializing the reply (add) form. It is pre-filled when
     * editing a pre-existing reply.
     *
     * Whatever you put in here while submitting the reply form (using
     * onReplyFormSubmit), is send to the CMS as-is.
     *
     * @fontosdk
     */
    metadata: ReviewMetadata;
    /**
     * @remarks
     * The status of the reply.
     * Replies are created with {@link ReviewReplyStatus} SHARED by default.
     *
     * Note: We set the reply to {@link ReviewReplyStatus} ARCHIVED when the user
     * presses the "Remove" menu item. We send an edit request to the CMS to
     * edit the reply's status to this value. This is for auditing purposes;
     * data should never be actually deleted from the CMS.
     *
     * It's an (optional) responsibility of the CMS to filter out any archived
     * replies (which is implemented as such by Fonto's dev-cms).
     *
     * @fontosdk
     */
    status: ReviewReplyStatus;
    /**
     * @remarks
     * An ISO-8601 timestamp indicating when this reply was created.
     *
     * This can be passed to a JavaScript Date object directly or used with
     * fontoxml-localization to make the timestamp translatable and format it
     * at the same time.
     *
     * @fontosdk
     */
    timestamp: string;
    /**
     * @remarks
     * The author of the reply.
     *
     * @fontosdk
     */
    author: ReviewAuthor;
};
/**
 * @remarks
 * The identifier for this review annotation type, has to be unique for each
 * annotation type. This is also used as the value for `type` on a specific
 * annotation (which is useful when customizing the filter UI and logic and to
 * distinguish it on the backend).
 *
 * @fontosdk importable
 */
export declare type ReviewAnnotationTypeId = string;
/**
 * @remarks
 * Configuration for Review to be used in the {@link
 * ConfigurationValueTypes."review-configuration"} configuration variable.
 *
 * @see {@link ConfigurationValueTypes."review-configuration"}
 *
 * @fontosdk importable
 */
export declare type ReviewConfiguration = {
    /**
     * @remarks
     * The initial status of annotations that are created. Supported values are
     * 'private' and 'shared'.
     *
     * @fontosdk
     */
    initialAnnotationStatus: string;
    /**
     * @remarks
     * Indicates whether the share button, used to share all comments, is shown in the
     * comments navigator.
     *
     * @fontosdk
     */
    showShareAllAnnotations: boolean;
};
/**
 * @remarks
 * The type of the props coming in your Review filter form.
 *
 * @fontosdk importable
 */
export declare type ReviewFilterFormProps = {
    /**
     * @remarks
     * Errors occur as a result of a submitting the filter form
     * (which also happens when removing one of the summary chips).
     *
     * @fontosdk
     */
    error?: ReviewAnnotationError;
    /**
     * @remarks
     * A mapping of a form component id/name to its current feedback or null.
     * This starts out as an empty object and will be filled after onInitialize
     * is called and change whenever onFieldChange is called.
     *
     * @fontosdk
     */
    feedbackByName: FdsFormFeedbackByName;
    /**
     * @remarks
     * A callback that should be called whenever the value inside your form component changes.
     * Make sure it receives all 3 properties; name must be a string but value and feedback can contain whatever you like.
     *
     * Set feedback to null if there is no feedback, otherwise you cannot submit the form.
     *
     * @fontosdk
     */
    onFieldChange({ name, value, feedback, }: {
        /**
         * @fontosdk
         */
        name: string;
        /**
         * @fontosdk
         */
        value: FdsFormValueByName;
        /**
         * @fontosdk
         */
        feedback: FdsFormFeedbackByName;
    }): void;
    /**
     * @remarks
     * A callback that can be called to initialize an (FDS) {@link Form} in one go (as opposed to separately for each field via onFieldChange.
     * Make sure it receives either null or an object mapping for both keys.
     *
     * @fontosdk
     */
    onInitialize({ feedbackByName, valueByName, }: {
        /**
         * @fontosdk
         */
        feedbackByName: FdsFormFeedbackByName;
        /**
         * @fontosdk
         */
        valueByName: FdsFormValueByName;
    }): void;
    /**
     * @remarks
     * Can be one of "editor" or "review".
     *
     * Optionally use this to make anything specific to a specific route/product/app context.
     *
     * @fontosdk
     */
    productContext: string;
    /**
     * @remarks
     * Whether or not you should display form feedback at this point.
     *
     * Note: By default, an FDS {@link Form} shows form feedback as a field changes (while the user changes it).
     * For the fontoxml-feedback add-on, we chose to only display feedback after submitting a form.
     * This is achieved by stripping any feedback from the given feedbackValueByName unless showFeedback is set to true.
     * Which only happens after the form is submitted.
     *
     * @fontosdk
     */
    showFeedback: boolean;
    /**
     * @remarks
     * A mapping of a form component id/name to its current value or default value.
     * This starts out as an empty object and will be filled after onInitialize is called and change whenever onFieldChange is called.
     *
     * @fontosdk
     */
    valueByName: FdsFormValueByName;
};
/**
 * @remarks
 * The props for the filter form summary component.
 *
 * @fontosdk importable
 */
export declare type ReviewFilterFormSummaryComponent = {
    /**
     * @remarks
     * Errors occur as a result of a submitting the filter form
     * (which also happens when removing one of the summary chips).
     *
     * @fontosdk
     */
    error?: ReviewAnnotationError;
    /**
     * @remarks
     * A mapping of a form component id/name to its current feedback or null.
     *
     * @fontosdk
     */
    feedbackByName: FdsFormFeedbackByName;
    /**
     * @remarks
     * Whether the controls in the filter summary need to be disabled. E.g. when certain other operations in Fonto are ongoing.
     *
     * @fontosdk
     */
    isDisabled: boolean;
    /**
     * @remarks
     * This is true when the filter form is being submitted or change is made in the form through the summary,
     * use this to display a loading/submitting state.
     *
     * @fontosdk
     */
    isSubmitting: boolean;
    /**
     * @remarks
     * A callback that should be called whenever you want to change a filter form value from within the summary.
     * Make sure it receives an object mapping for valueByName containing all the other values, you have to copy (...spread) them from the given valueByName prop.
     *
     * Omit feedbackByName or set it to null, or to a mapping only containing null values,
     * if there is no feedback, otherwise the user cannot submit the form (via the submit button in the filter form).
     *
     * @fontosdk
     */
    onChange(valueByName: FdsFormValueByName, feedbackByName: FdsFormFeedbackByName): void;
    /**
     * @remarks
     * Can be one of: "editor" or "review".
     * Optionally use this to make anything specific to a specific route/product/app context.
     *
     * @fontosdk
     */
    productContext: string;
    /**
     * @remarks
     * Whether or not you should display form feedback at this point.
     * Note: By default, an FDS form shows form feedback as a field changes (while the user changes it).
     * For the fontoxml-feedback add-on, we chose to only display feedback after submitting a form.
     * This is achieved by stripping any feedback from the given feedbackValueByName unless showFeedback is set to true. Which only happens after the form is submitted.
     *
     * @fontosdk
     */
    showFeedback: boolean;
    /**
     * @remarks
     * A mapping of a form component id/name to its current value or default value.
     *
     * @fontosdk
     */
    valueByName: FdsFormValueByName;
};
/**
 * Function which will check whether any feedback filter is active on
 * the specified product context, which can be Fonto Editor or Fonto Review.
 *
 * @param currentFilterFormValues - Feedback filters form values.
 * @param productContext - Product context.
 *
 * @returns true if any feedback filter is active, otherwise false.
 *
 * @fontosdk importable
 */
export declare type ReviewIsAnyFilterActive = (currentFilterFormValues: FdsFormValueByName, productContext?: 'editor' | 'review') => boolean;
/**
 * Object which will act as the parameter of the function to configure the
 * feedback filters on the Fonto Editor and the Fonto Review product contexts.
 *
 * @fontosdk
 */
export declare type ConfigureReviewFiltersOptions = {
    /**
     * The component for the feedback filters form.
     *
     * @fontosdk
     */
    FormComponent?: ComponentType;
    /**
     * The component for the feedback filters form summary.
     *
     * @fontosdk
     */
    FormSummaryComponent?: ComponentType;
    /**
     * The initial state for the feedback filters on the Fonto
     * Editor context.
     *
     * @remarks
     * Defaults to an empty object.
     *
     * @fontosdk
     */
    initialFilterStateForEditor?: FdsFormValueByName;
    /**
     * The initial state for the feedback filters on the Fonto
     * Review context.
     *
     * @remarks
     * Defaults to an empty object.
     *
     * @fontosdk
     */
    initialFilterStateForReview?: FdsFormValueByName;
    /**
     * A callback that returns whether there is an active filter.
     *
     * @remarks
     * Defaults to a function which will return true if at least one
     * filter form value is set to a {@link https://developer.mozilla.org/en-US/docs/Glossary/Truthy | truthy} value.
     *
     * @fontosdk
     */
    isAnyFilterActive?: ReviewIsAnyFilterActive;
    /**
     * The state which will be set for the feedback filters from
     * the Fonto Editor context when they are cleared.
     *
     * @remarks
     * Defaults to an empty object.
     *
     * @fontosdk
     */
    emptyFilterStateForEditor?: FdsFormValueByName;
    /**
     * The state which will be set for the feedback filters from
     * the Fonto Review context when they are cleared.
     *
     * @remarks
     * Defaults to an empty object.
     *
     * @fontosdk
     */
    emptyFilterStateForReview?: FdsFormValueByName;
};
export {};
