import type { FC } from 'react';
import type { FdsIsDisabled } from 'fontoxml-design-system/src/types';
import type { DocumentHistoryMode } from './types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc fds/types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * @remarks
     * The label of the button. This overrides the label provided by the
     * "go-to-history-for-focused-document" operation.
     *
     * @fontosdk
     */
    label?: string;
    /**
     * @remarks
     * The mode to launch Document History in.
     *
     * Defaults to the default mode set on {@link ConfigurationValueTypes."document-history-configuration"}.
     *
     * @fontosdk
     */
    mode?: DocumentHistoryMode;
};
/**
 * @remarks
 * Button which transitions the user to the Document History route when clicked.
 *
 * If the document is saving or the save has errored, the button is rendered in a
 * disabled state. This ensures a document save has happened before the user can
 * request a changelog on the Document History route. Additionally the saving state
 * is further clarified in the representation of the button and the tooltip shown
 * on hover.
 *
 * @fontosdk importable
 */
declare const DocumentHistoryShowChangesButton: FC<Props>;
export default DocumentHistoryShowChangesButton;
