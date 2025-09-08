import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { FontoTextNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Delete a piece of the given textNode
 *
 * @fontosdk
 *
 * @param textNode      - The textNode to partially delete
 * @param rangeToDelete - Range to delete from the textnode. Should either have its startContainer, its
 *                        endContainer or both being the textNode
 * @param blueprint     - The blueprint to use for the delete
 * @param format        - The format containing the validator, synthesizer and the metadata to use
 *
 * @returns The success of the delete
 */
export default function deleteTextInRange(textNode: FontoTextNode, rangeToDelete: BlueprintRange, blueprint: Blueprint, format: Format): boolean;
