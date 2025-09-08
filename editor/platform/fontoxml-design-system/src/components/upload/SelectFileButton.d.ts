import type { FC } from 'react';
import type { FdsIconName, FdsIsDisabled, FdsLabelValue, FdsOnClickCallback, FdsTooltipContent } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsIconName}
     *
     * @fontosdk
     */
    iconAfter?: FdsIconName;
    /**
     * {@inheritDoc ../../types#FdsIsDisabled}
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
    /**
     * {@inheritDoc ../../types#FdsLabelValue}
     *
     * @fontosdk
     */
    label?: FdsLabelValue;
    /**
     * @remarks
     * Specifies which MIME types are accepted for upload.
     *
     * For more information about MIME types, check the {@link
     * https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types |
     * MDN documentation}
     *
     * @fontosdk
     */
    mimeTypesToAccept?: string;
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick?: FdsOnClickCallback;
    /**
     * @remarks
     * A callback that is called whenever a file is selected.
     *
     * @fontosdk
     *
     * @param selectedFiles - The currently selected files. Is always a FileList
     * of length 1. The File can be accessed through selectedFiles[0].
     */
    onSelect: (selectedFiles: FileList | null) => void;
    /**
     * {@inheritDoc ../../types#FdsTooltipContent}
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
};
/**
 * @remarks
 * Renders a {@link Button} which triggers a native file dialog, allowing the user
 * to select a file. Generally used as a trigger for a file upload action. The
 * allowed file types (MIME types) can be specified using a prop.
 *
 * @see {@link fds-playground/select-file-button}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SelectFileButton: FC<Props>;
export default SelectFileButton;
