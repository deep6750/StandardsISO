import type { PipelinedImporterOutputProcessor } from './types';
/**
 * @remarks
 * Output a single chunk as plain text, disregarding the label(s) and executing all
 * registered fallbacks
 *
 * @fontosdk importable
 */
export default function createPlainTextOutputProcessor(): PipelinedImporterOutputProcessor;
