import type { DocumentMetadata } from 'fontoxml-documents/src/types';
/**
 * @remarks
 * Represents a single 'chunk' of incompletely annotated text
 *
 * @fontosdk
 */
declare class PipelinedImporterChunk {
    private constructor();
    /**
     * @remarks
     * The text content of this chunk. Mutate it in an input processor.
     *
     * @fontosdk
     */
    text: string;
    /**
     * @remarks
     * Add a label for this chunk
     *
     * @fontosdk
     *
     * @param label    - The type of label the chunk should have, for instance, Paragraph of List
     * @param metadata - The metadata for the PipelinedImporterChunk, for instance, the approximated
     *                   indentation level for the chunk
     */
    addLabel(label: string, metadata?: DocumentMetadata): void;
    /**
     * @remarks
     * Set the fallBackfunction, used when converting back from the annotated text for
     * a plain text import Add a fallbackFunction undoing every text change done. ie:
     * originalText = '- A list item'
     *
     * ```
     * // Execute a text change here, removing the '- '
     * text = 'A list item'
     *
     * // Add the '- ' back when falling back to plain text
     * addFallback(function (chunk){ chunk.text = '- ' + chunk.text});
     * ```
     *
     * @fontosdk
     *
     * @param fallbackFunction - A function that when called should undo any
     *                           text changes in the given chunk.
     */
    addFallback(fallbackFunction: (chunk: PipelinedImporterChunk) => void): void;
    /**
     * @remarks
     * Fallback to the original version of the text, used for falling back to a
     * plain text import.
     *
     * @fontosdk
     *
     * @returns An approximation of the original text
     */
    fallback(): string;
}
export default PipelinedImporterChunk;
