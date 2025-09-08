import type { PipelinedImporterOutputProcessor } from './types';
/**
 * @remarks
 * Output a single chunk as plain text, but only if there is just one chunk to
 * transform, disregarding the label(s) and executing all registered fallbacks
 *
 * @fontosdk importable
 */
export default function createSingleChunkAsPlainTextOutputProcessor(): PipelinedImporterOutputProcessor;
