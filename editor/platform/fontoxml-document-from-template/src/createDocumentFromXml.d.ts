import type { DocumentId } from 'fontoxml-documents/src/types';
import type { DocumentFromTemplateOptions } from './types';
/**
 * @remarks
 * Create a new document using the given xml string.
 *
 * The given xml string is used as a template for the new document. Then
 * modifyTemplateCallback option can be used to modify the template before
 * creating the document.
 *
 * By default, this function does not modify or assign IDs for elements within
 * the template. In order to guarantee the uniqueness of IDs within generated
 * documents you can call {@link replaceAllIdentifiersInDocument} from the
 * `modifyTemplateCallback` option, or alternatively perform these (and possibly
 * other) changes on the CMS side in the implementation of your `POST /document`
 * endpoint.
 *
 * @example
 * ```ts
 * import readOnlyBlueprint from 'fontoxml-blueprints/src/readOnlyBlueprint';
 * import createDocumentFromXml from 'fontoxml-document-from-template/src/createDocumentFromXml';
 * import replaceAllIdentifiersInDocument from 'fontoxml-document-from-template/src/replaceAllIdentifiersInDocument';
 * import documentsManager from 'fontoxml-documents/src/documentsManager';
 * import type { DocumentId } from 'fontoxml-documents/src/types';
 * import serializeNodeToXml from 'fontoxml-dom-utils/src/serializeNodeToXml';
 * import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
 * import evaluateXPathToFirstNode from 'fontoxml-selectors/src/evaluateXPathToFirstNode';
 *
 * async function cloneDocument(
 * 	documentId: DocumentId
 * ): Promise<DocumentId> {
 * 	const documentNode = documentsManager.getDocumentNode(documentId);
 * 	const originDocumentElement = evaluateXPathToFirstNode(
 * 		'child::element()',
 * 		documentNode,
 * 		readOnlyBlueprint
 * 	);
 *
 * 	const documentId = await createDocumentFromXml(
 * 		serializeNodeToXml(
 * 			originDocumentElement as FontoElementNode<'readable'>
 * 		),
 * 		{
 * 			modifyTemplateCallback: (documentNode, blueprint) => {
 * 				replaceAllIdentifiersInDocument(documentNode, blueprint);
 * 			},
 * 		}
 * 	);
 *
 * // The new document is now loaded in the documentsManager, identified by the
 * // returned `documentId`. However, it will not be visible in the editor. To
 * // start editing it, either add a reference to it from the documents defining
 * // the hierarchy, or use the `update-initial-documents-list` operation to
 * // open it directly.
 * 	return documentId;
 * }
 *
 * ```
 *
 * @fontosdk importable
 *
 * @param xml               - The string of the xml to use as a template for the new document.
 * @param options           -
 *
 * @returns Returns a promise which resolves to the documentId of the created document.
 */
export default function createDocumentFromXml(xml: string, options?: DocumentFromTemplateOptions): Promise<DocumentId>;
