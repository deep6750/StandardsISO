/**
 * @remarks
 * Returns a certain aspect of the document with the given id, as set using
 * setDocumentAspect. Will subscribe to changes to the given aspect on the given
 * document and return the current value of the given aspect.
 *
 * Use documentsManager.setDocumentAspect() to change it (usually not done in a
 * React component).
 *
 * @fontosdk importable
 *
 * @param documentId - The id of the document to subscribe on
 * @param aspectName - The name of the aspect to subscribe on
 */
export default function useDocumentAspect(documentId: string, aspectName: string): any | null;
