import type { CmsClientError } from 'fontoxml-connector/src/types';
import type { DocumentContext, RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
/**
 * Generic metadata type, usually expressed in the form of a Javascript object.
 *
 * @fontosdk
 */
declare type ResponseMetadata = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
/**
 * @remarks
 * The remote indentifier of an asset for example image. This is used in calls to
 * the browse, load and save CMS APIs.
 *
 * @fontosdk importable
 */
export declare type AssetId = string;
/**
 * @remarks
 * The Id of a folder. This is used in a number of CMS requests.
 *
 * @fontosdk importable
 */
export declare type FolderId = string;
/**
 * @remarks
 * The response body of a POST request to `/asset`.
 *
 * @fontosdk importable
 */
export declare type AssetUploadResponseBody = {
    /**
     * The identifier of the uploaded asset.
     *
     * @fontosdk
     */
    id: string;
    /**
     * The label to use to represent the uploaded asset.
     *
     * @fontosdk
     */
    label: string;
    /**
     * The type of the uploaded asset.
     *
     * @fontosdk
     */
    type: string;
    /**
     * The metadata related to the uploaded asset.
     *
     * @fontosdk
     */
    metadata?: ResponseMetadata;
};
/**
 * Metadata specific to browse items.
 *
 * @fontosdk
 */
declare type BrowseResponseItemMetadata = ResponseMetadata & {
    /**
     * The icon name to show for the browse item.
     *
     * These icons are shown for these items:
     *
     *  - `folder-o` for 'folder'
     *  - `file-text-o` for 'document'
     *  - `file-image-o` for 'image'
     *  - `file-o` for 'document-template'
     *
     * @fontosdk
     */
    icon?: string;
    /**
     * Whether the item should be rendered as a disabled item. This means the
     * user can not select the item.
     *
     * @fontosdk
     */
    isDisabled?: boolean;
    /**
     * An additional description of the item. Should only be used when type is
     * set to 'document-template'.
     *
     * @fontosdk
     */
    description?: string;
    /**
     * Additional properties for an item. Should only be used when type is set
     * to 'image'.
     *
     * @fontosdk
     */
    properties?: {
        /**
         * @fontosdk
         */
        [key: string]: number | string;
    };
};
/**
 * The browse item returned in a standard browse response.
 *
 * @fontosdk importable
 */
export declare type BrowseResponseItem = {
    /**
     * The identifier to use as value for a link, href, source or id of the
     * resource to load.
     *
     * @remarks
     * A `null` id may only be used on the first item in
     * {@link BrowseResponseMetadata.hierarchy}, where it represents the root
     * folder.
     *
     * @fontosdk
     */
    id: string | null;
    /**
     * The label to use to represent the resource.
     *
     * @fontosdk
     */
    label: string;
    /**
     * The type of item. For example: folder, document, document-template, link,
     * image, file, unknown.
     *
     * @fontosdk
     */
    type: string;
    /**
     * The implementation specific metadata for this item. Refer to
     * {@link BrowseResponseItemMetadata} for more information.
     *
     * @fontosdk
     */
    metadata?: BrowseResponseItemMetadata;
};
/**
 * The metadata found on a standard browse response body.
 *
 * @fontosdk
 */
declare type BrowseResponseMetadata = ResponseMetadata & {
    /**
     * Browse items representing the ancestry of the folder for which results
     * are returned, starting with the root folder. Enables navigating upward
     * when browsing starts in a folder that is not the root.
     *
     * @fontosdk
     */
    hierarchy?: BrowseResponseItem[];
};
/**
 * @remarks
 * The response body of a POST request to `/browse`.
 *
 * @fontosdk importable
 */
export declare type BrowseResponseBody = {
    /**
     * An array of items. This array may be empty if the request does not match
     * any items.
     *
     * @fontosdk
     */
    items: BrowseResponseItem[];
    /**
     * The total number of items which matched the request. This number may be
     * higher than the length of the item array when pagination is used.
     *
     * @fontosdk
     */
    totalItemCount: number;
    /**
     * The implementation specific metadata describing the properties of the
     * response body. Some properties are reserved. Refer to the
     * {@link BrowseResponseMetadata} type for more information on reserved
     * properties.
     *
     * @fontosdk
     */
    metadata?: BrowseResponseMetadata;
};
export {};
