import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { Format } from 'fontoxml-schema-experience/src/format';
import type PipelinedImporterChunk from './chunks/PipelinedImporterChunk';
/**
 * @fontosdk importable
 */
export type { default as PipelinedImporterChunk } from './chunks/PipelinedImporterChunk';
/**
 * @fontosdk importable
 *
 * @param chunks - The chunks to process
 *
 * @returns The processed chunks
 */
export declare type PipelinedImporterInputProcessor = (chunks: PipelinedImporterChunk[]) => PipelinedImporterChunk[];
/**
 * @fontosdk importable
 */
export declare type PipelinedImporterChunkPosition = {
    /**
     * @fontosdk
     */
    index: number;
};
/**
 * @fontosdk importable
 *
 * @param inputChunks   - The inputted chunks
 * @param position      - The position at which to start inserting, is placed after the inserted chunk
 *                        on success
 * @param chunkPosition - The index of the chunk to start outputting
 * @param blueprint     - The blueprint to output in
 * @param format        - The format to use for validating the output
 *
 * @returns The success of the output procedure, if false, text insertion was not allowed in this
 * position else, the text is inserted
 */
export declare type PipelinedImporterOutputProcessor = (inputChunks: PipelinedImporterChunk[], position: BlueprintPosition, chunkPosition: PipelinedImporterChunkPosition, blueprint: Blueprint, format: Format) => boolean;
