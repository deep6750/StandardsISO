import type { DocumentId } from 'fontoxml-documents/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import type { DocumentFromTemplateOptions } from './types';
/**
 * @remarks
 * Create a new document using the given remote document as a template.
 *
 * This will load the template document, apply mutations as specified in the given
 * callback (if any), and then send the result to the CMS in order to create a new
 * document.
 *
 * By default, this function does not modify or assign IDs for elements within
 * the template. In order to guarantee the uniqueness of IDs within generated
 * documents you can call {@link replaceAllIdentifiersInDocument} from the
 * `modifyTemplateCallback` option, or alternatively perform these (and possibly
 * other) changes on the CMS side in the implementation of your `POST /document`
 * endpoint.
 *
 * Usage example:
 *
 * ```
 * const documentId = await createDocumentFromRemoteTemplate('template-remote-id', {
 *     modifyTemplateCallback: function modifyTemplate (documentNode, blueprint, format) {
 *   	   // Modify the document before it is sent to the CMS
 *   	   // The blueprint will be validated for you
 *     }
 * });
 *
 * // The new document is now loaded in the documentsManager, identified by the
 * // returned `documentId`. However, it will not be visible in the editor. To
 * // start editing it, either add a reference to it from the documents defining
 * // the hierarchy, or use the `update-initial-documents-list` operation to
 * // open it directly.
 * ```
 *
 * @fontosdk importable
 *
 * @param remoteDocumentId               - The remote ID of the document to use as a template
 * @param options                        -
 *
 * @returns Returns a promise which resolves to the documentId of the created document.
 */
export default function createDocumentFromRemoteTemplate(remoteDocumentId: RemoteDocumentId, options?: DocumentFromTemplateOptions): Promise<DocumentId>;
