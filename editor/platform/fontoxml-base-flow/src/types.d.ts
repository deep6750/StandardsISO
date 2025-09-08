import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintSelection from 'fontoxml-blueprints/src/BlueprintSelection';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { OperationStepData } from 'fontoxml-operations/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
import type { XQExpression } from 'fontoxml-selectors/src/types';
import type CustomMutationResult from './CustomMutationResult';
/**
 * @remarks
 * If "always", the `defaultTextContainer` will always be created as a wrapper when
 * inserting text into the element. This option creates a wrapping
 * `defaultTextContainer` if it does not exist when text is inserted.
 *
 * If set to "if-needed", the element is omitted unless two instances are required
 * adjacent to each other. In other cases, the element is assumed to wrap any group
 * of adjacent inlines implicitly. The visualization in this case is determined by
 * the value of the `implicit` property of the {@link
 * DefaultTextContainerConfiguration}. If inline nodes are not allowed as children
 * by the schema then this will behave similar to "always". For this reason,
 * "if-needed" should ideally be used if the schema supports mixed inline and block
 * nodes as children.
 *
 * When edits are made, the content of elements defining a `defaultTextContainer`
 * is normalized automatically based on the value set here. For "if-needed", this
 * favors minimal markup. For "always", any group of text and inlines will be
 * wrapped.
 *
 * If the `implicit` property is set to "inline", wrapping the
 * `defaultTextContainer` around text is assumed to not affect its layout. However,
 * this may be used to automatically generate an element around text typed into the
 * element. In this configuration, `insert` must be set to "always", and only text
 * nodes will be wrapped.
 *
 * @see {@link DefaultTextContainerConfiguration}
 *
 * @fontosdk importable
 */
export declare type DefaultTextContainerInsertBehavior = 'always' | 'if-needed';
/**
 * @remarks
 * Determines how implicit blocks should render and behave in elements that
 * configure a `defaultTextContainer`. Implicit blocks are formed by groups of
 * adjacent text and inlines.
 *
 * If "block", such groups render as the {@link configureAsBlock} family and can be
 * split using enter.
 *
 * If "line", they render as the {@link configureAsLine} family and can be split
 * using shift+enter.
 *
 * If set to "inline", the `defaultTextContainer` is assumed to not affect the
 * layout. Implicit blocks are only affected by enter if that splits an ancestor
 * element. In this configuration, `insert` must be set to "always".
 *
 * @see {@link DefaultTextContainerConfiguration}
 *
 * @fontosdk
 */
declare type DefaultTextContainerImplicitBehavior = 'block' | 'inline' | 'line';
/**
 * Element that the text will be wrapped into when a node cannot contain text
 * directly.
 *
 * @remarks
 * If an element cannot contain text directly, but the author should be able to
 * navigate into it and start typing, the 'default text container' is the element
 * that the text will be wrapped into when the author does so.
 *
 * For example, if a `<section>` is not allowed to contain text directly but it can
 * contain paragraph elements, `p` is probably a useful setting as
 * `defaultTextContainer`.
 *
 * If the `defaultTextContainer` is set to a string (element qualified name), the
 * default text container is set to the following configuration:
 *
 * ```javascript
 * {
 * 		localName: string; // From string
 * 		namespaceURI: string | null; // From string
 * 	    insert: 'always',
 * 		implicit: 'block'
 *  }
 * ```
 *
 * For mixed blocks and inlines, it is recommended to configure the defaultTextContainer.
 * Refer to {@link fonto-documentation/docs/configure/elements.xml#id-2345d0e9-4e82-4b98-b9c4-b316117234ab | configuring elements for mixed blocks and inlines}
 * to learn more.
 *
 * Examples:
 *
 * ```javascript
 * // Set an element qualified name as the default text container
 * configureProperties(sxModule, 'self::section', {
 * 		defaultTextContainer: 'p',
 * });
 *
 * // Specify the default text container with additional configuration
 * configureProperties(sxModule, 'self::section', {
 * 		defaultTextContainer: {
 * 			localName: 'p',
 * 			namespaceURI: null,
 * 			insert: 'if-needed',
 * 			implicit: 'block',
 * 		},
 * 	});
 * ```
 *
 * @fontosdk importable
 */
export declare type DefaultTextContainerConfiguration = {
    /**
     * @remarks
     * localName of the element used as a text container.
     *
     * @fontosdk
     */
    localName: string;
    /**
     * @remarks
     * namespaceURI of the element used as a text container.
     *
     * @fontosdk
     */
    namespaceURI: string | null;
    /**
     * @remarks
     * When the text container will be inserted.
     *
     * @fontosdk
     */
    insert: DefaultTextContainerInsertBehavior;
    /**
     * @remarks
     * How an implicit block should render and behave.
     *
     * @fontosdk
     */
    implicit: DefaultTextContainerImplicitBehavior;
};
/**
 * @remarks
 * Fonto offers many generic operations, covering most operations that can be
 * performed on typical XML documents. However, some specific situations may
 * require more direct access to the XML structure. In this case, developers may
 * consider writing a custom mutation.
 *
 * A custom mutation is a callback, registered under a unique name using
 * addCustomMutation. When the custom mutation is invoked by an operation (using a
 * step of type custom-mutation/[name]), the callback is invoked with the following
 * arguments. Please refer to the corresponding topics for more details on the API
 * of each argument:
 *
 * The custom mutation callback may modify the XML through the provided blueprint
 * and can change the selection by modifying selection according to the needs of
 * the application. It should always return an instance of the CustomMutationResult
 * class, indicating the result of the operation. In addition to this result, the
 * changes made to the blueprint and the selection should be valid for the
 * mutation to succeed. This validation is automatically performed if the callback
 * returns CustomMutationResult.ok().
 *
 * Many standard mutation primitives are accessible from the fontoxml-base-flow
 * package, which is part of the base platform. For creation of new elements and
 * other nodes, use the Document node of the targeted document as a factory.
 *
 * See the documentation on {@link
 * https://developer.mozilla.org/en-US/docs/Web/API/Document/createElementNS |
 * createElementNS} for more information.
 *
 * Although the Nodes obtained through the blueprint and selection contain mutation
 * methods, never use these to mutate the XML document directly. Always use the
 * blueprint API.
 *
 * If the `overrideRange` property in `argument` is set, the selection passed to
 * the custom mutation callback is based on the range specified in the
 * `overrideRange` property. In that case, when the mutation callback returns,
 * the (updated) selection is validated, and the `overrideRange` property in
 * `argument` is updated with the (updated) selection. Thus the custom mutation
 * callback does not need to manage checking or updating the `overrideRange`
 * property itself, and can just use the `selection` parameter.
 *
 * @see {@link CustomMutationResult}
 * @see {@link Blueprint}
 *
 * @fontosdk importable
 *
 * @param argument  - The step data passed to the operation step.
 * @param blueprint - Blueprints provide a layer over the XML DOM in which changes can be made without
 *                    affecting the actual document(s)
 * @param format    - Provides access to the schema, including validation.
 * @param selection - The current selection, or the range as specified by the overrideRange argument
 *                    (See {@link OverrideRange}).
 *
 * @returns The result of this mutation. Note that returning ok() is ignored when validation fails.
 */
export declare type CustomMutation = (argument: OperationStepData, blueprint: Blueprint, format: Format, selection: BlueprintSelection) => CustomMutationResult;
/**
 * @remarks
 * A range object using node Id's instead of nodes for the start and end
 * containers. Used for overriding the affected range of an operation which usually
 * is the selection range.
 *
 * @fontosdk importable
 */
export declare type OverrideRange = {
    /**
     * @remarks
     * The start container of the range. Should always be before the end container, in
     * document order.
     *
     * @fontosdk
     */
    startContainerNodeId: NodeId;
    /**
     * @remarks
     * Index among the start container's childNodes or characters (if it is a text
     * node) at which to start the selection.
     *
     * @fontosdk
     */
    startOffset: number;
    /**
     * @remarks
     * The end container of the range. Should always be after the start container, in
     * DOM order.
     *
     * @fontosdk
     */
    endContainerNodeId: NodeId;
    /**
     * @remarks
     * Index among the end container's childNodes or characters (if it is a text node)
     * at which to end the selection.
     *
     * @fontosdk
     */
    endOffset: number;
    /**
     * @remarks
     * Use this option to set the direction of the selection explicitly. Note that
     * using this property does not influence the fact that the start position should
     * be before the end position.
     *
     * @fontosdk
     */
    selectionIsBackwards: boolean;
};
export {};
