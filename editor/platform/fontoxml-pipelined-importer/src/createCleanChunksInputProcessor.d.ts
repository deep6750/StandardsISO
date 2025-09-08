import type PipelinedImporterChunk from './chunks/PipelinedImporterChunk';
import type { PipelinedImporterInputProcessor } from './types';
/**
 * @remarks
 * Create a clean-up step in the importing pipeline. This step will use the given
 * transformation to transform a chunk. The reverseTransform is used to 'undo' the
 * changes.
 *
 * @fontosdk importable
 *
 * @param labelsToClean    - The labels which should be cleaned. Null signals all chunks should be
 *                           transformed
 * @param transform        - The function which is called for every chunk. Should edit the chunk
 *                           in-place
 * @param reverseTransform - The reverse of the transform. Should return the chunk to its previous
 *                           state It is advised to place remarks of the metadata of the current label
 *
 * @returns A configured instance of a transformation step
 */
export default function createCleanChunksInputProcessor(labelsToClean: string[] | null, transform: (chunk: PipelinedImporterChunk) => void, reverseTransform?: (chunk: PipelinedImporterChunk) => void): PipelinedImporterInputProcessor;
