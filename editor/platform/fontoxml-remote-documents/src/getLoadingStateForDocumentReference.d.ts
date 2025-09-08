import type DocumentReference from 'fontoxml-documents/src/DocumentReference';
import type { DocumentReferenceLoadingState } from './types';
/**
 * @remarks
 * Gets the summarized loading state for the given DocumentReference. To be used in
 * cases where the corresponding document or a placeholder for loading it is shown
 * in the UI.
 *
 * @fontosdk importable
 *
 * @param documentReference -
 */
declare function getLoadingStateForDocumentReference(documentReference: DocumentReference): DocumentReferenceLoadingState;
export default getLoadingStateForDocumentReference;
