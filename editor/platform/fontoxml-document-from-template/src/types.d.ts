import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { DocumentMetadata } from 'fontoxml-documents/src/types';
import type { FontoDocumentNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @fontosdk importable
 */
export declare type DocumentFromTemplateModifyCallback = (documentNode: FontoDocumentNode, blueprint: Blueprint, format: Format) => void;
/**
 * @fontosdk importable
 */
export declare type DocumentFromTemplateOptions = {
    /**
     * Can be used to modify the document before it is sent to the CMS.
     * This should not edit any other document, because no undo steps will
     * be created for these changes.
     *
     * @fontosdk
     */
    modifyTemplateCallback?: DocumentFromTemplateModifyCallback;
    /**
     * The metadata passed to the CMS, see POST /document
     *
     * @fontosdk
     */
    metadata?: DocumentMetadata;
    /**
     * The remote ID of the document providing content in which a
     * new document is created, see POST /document
     *
     * @fontosdk
     */
    referrerDocumentId?: string;
    /**
     * The folder ID passed to the CMS, see POST /document
     *
     * @fontosdk
     */
    folderId?: string;
};
