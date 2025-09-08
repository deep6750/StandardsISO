import type { DocumentId } from 'fontoxml-documents/src/types';
import type { DocumentFromTemplateOptions } from './types';
/**
 * @remarks
 * Creates a new document from a given template file and loads it.
 *
 * The templates are required to be in 'assets/templates' and should be packaged
 * in an appropriate feature package.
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
 * const documentId = await createDocumentFromLocalTemplate('my-template.xml', {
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
 * @param templateFilename - The name of the template file from which to create the
 *                           document. Must be in /assets/templates/.
 * @param options          -
 *
 * @returns Returns a promise which resolved to the documentId of the created document.
 */
export default function createDocumentFromLocalTemplate(templateFilename: string, options?: DocumentFromTemplateOptions): Promise<DocumentId>;
