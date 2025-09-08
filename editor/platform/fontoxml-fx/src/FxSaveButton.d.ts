import type { FdsIsDisabled, FdsTooltipContent } from 'fontoxml-design-system/src/types';
/**
 * @remarks
 * A button representing the saving and save error states of the documents
 * currently loaded in the editor. When clicking the button, the editor will
 * trigger a save of the dirty documents.
 *
 * If an error is present in one of the documents, the button triggers a dropdown
 * showing a menu of errored documents. When clicking a document in this menu, it
 * scrolls the corresponding document into view.
 *
 * @fontosdk importable
 */
declare const FxSaveButton: import("react").NamedExoticComponent<{
    /**
     * {@inheritDoc fds/types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc fds/types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
}>;
export default FxSaveButton;
