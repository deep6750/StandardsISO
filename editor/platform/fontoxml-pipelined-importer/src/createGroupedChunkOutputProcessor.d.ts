import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoDocumentNode, FontoNode } from 'fontoxml-dom-utils/src/types';
import type BlueprintPosition from './../../fontoxml-blueprints/src/BlueprintPosition';
import type { PipelinedImporterOutputProcessor } from './types';
/**
 * @remarks
 * Generic PipelinedImporterChunk to node approach to inserting (a set of)
 * PipelinedImporterChunk(s) into the DOM.
 *
 * Example for the constructFunctions:
 *
 * ```javascript
 * function(blueprint, insertionPosition, document) {
 *     var newElement = document.createElement('someElement');
 *     insertionPosition.setAtBegin(newElement);
 *     return newElement;
 * }
 * ```
 *
 * Both constructor functions are optional, we can either create a single container
 * of a group of chunks, or create an element for each individual chunk, or both
 *
 * @fontosdk importable
 *
 * @param label                     - The label which will be attempted to be processed by this
 *                                    outputProcessor
 * @param constructContainerElement - A factory function for the outer element, created only once for a
 *                                    set of consecutive similar chunks
 * @param constructChildElement     - A factory function for the inner element, the inner element is
 *                                    created for ever consecutive chunk matching to the label
 *
 * @returns The actual processor
 */
export default function createGroupedChunkOutputProcessor(label: string, constructContainerElement: (blueprint: Blueprint, insertionPosition: BlueprintPosition, document: FontoDocumentNode) => FontoNode, constructChildElement: (blueprint: Blueprint, insertionPosition: BlueprintPosition, document: FontoDocumentNode) => FontoNode): PipelinedImporterOutputProcessor;
