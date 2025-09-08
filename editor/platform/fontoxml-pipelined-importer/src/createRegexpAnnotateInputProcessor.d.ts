import type { PipelinedImporterInputProcessor } from './types';
/**
 * @remarks
 * Create an annotator which recognizes the different types of chunk
 *
 * @fontosdk importable
 *
 * @param spec       - The specs with which the type of chunk can be recognized
 * @param chunkLabel - The label of the chunks recognized
 *
 * @returns The functions which annotates chunks with the specified label
 */
export default function createRegexpAnnotateInputProcessor(spec: RegExp, chunkLabel: string): PipelinedImporterInputProcessor;
