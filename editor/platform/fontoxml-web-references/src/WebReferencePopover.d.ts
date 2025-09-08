import type { FC } from 'react';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { OperationName } from 'fontoxml-operations/src/types';
import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    data: {
        /**
         * @remarks
         * A property that comes from the popover method self, contains the node
         * ID of the node that is configured. Does not need to be added in the
         * popoverData.
         *
         * @fontosdk
         */
        contextNodeId: NodeId;
        /**
         * @remarks
         * The operation for removing the reference. Is by default {@link
         * reference-delete}.
         *
         * @fontosdk
         */
        deleteOperationName?: OperationName;
        /**
         * @remarks
         * Only when an editOperationName is used, a edit button is made. The
         * edit operation should provide a way to edit the reference.
         *
         * @fontosdk
         */
        editOperationName?: OperationName;
        /**
         * @remarks
         * Automatically set to true if the popover is opened in a read-only
         * context, meaning either the reference is read-only or it is shown in
         * a preview.
         *
         * @fontosdk
         */
        isReadOnly?: boolean;
        /**
         * @remarks
         * Determines the reference content with a xpath query, starting from
         * the context node. Often this is just an attribute, for example
         * `@href`.
         *
         * @fontosdk
         */
        targetQuery: XPathQuery | XQExpression;
    };
};
/**
 * A popover used for web references.
 *
 * @remarks
 *
 * This popover is registered under the name `WebReferencePopover` and can be
 * used directly in family configuration by configuring
 * `visualization.popoverComponentName` and `visualization.popoverData` for any
 * reference element in a `configureSxModule.ts`:
 *
 * ```javascript
 * configureAsInlineLink(sxModule, xq`self::xref[@format="html"]`, 'hyperlink', {
 *     popoverComponentName: 'WebReferencePopover',
 *     popoverData: {
 *         editOperationName: 'dita-web-reference-edit',
 *         targetQuery: xq`@href`
 *     },
 *     referenceQuery: xq`@href`,
 * });
 * ```
 *
 * @fontosdk
 */
declare const WebReferencePopover: FC<Props>;
export default WebReferencePopover;
