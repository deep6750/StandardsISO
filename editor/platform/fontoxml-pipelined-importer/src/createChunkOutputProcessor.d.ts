import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { FontoDocumentNode, FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type { PipelinedImporterOutputProcessor } from './types';
/**
 * @remarks
 * Generic Chunk to node approach to inserting a single chunk into the Dom
 *
 * Example for the constructFunction:
 *
 * ```javascript
 * function (blueprint, insertionPosition, document) {
 *     var newElement = namespaceManager.createElement(document, 'someElement');
 *     insertionPosition.setAtBegin(newElement);
 *     return newElement;
 * }
 * ```
 *
 * The insertionPosition is placed at the position where the child will be
 * inserted. This can be used to keep track of context
 *
 * @fontosdk importable
 *
 * @param matchingLabel         - The label which will be attempted to be processed by this
 *                                outputProcessor
 * @param constructChildElement - A factory function for the inner element, the inner element is
 *                                created for ever consecutive chunk matching to the label
 *
 * @returns The actual processor
 */
export default function createChunkOutputProcessor(matchingLabel: string, constructChildElement: (blueprint: Blueprint, position: BlueprintPosition, document: FontoDocumentNode) => FontoElementNode): PipelinedImporterOutputProcessor;
