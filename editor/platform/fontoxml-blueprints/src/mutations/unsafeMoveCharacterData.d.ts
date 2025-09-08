import type { FontoCharacterDataNode } from 'fontoxml-dom-utils/src/types';
import type Blueprint from '../Blueprint';
/**
 * @remarks
 * Move a portion of characterData from one characterDataNode to another.
 *
 * Unsafe, do not use directly. The "unsafe" part in this function only refers to
 * the fact that the function does not do any validation, in contrast to primitives
 * that always guarantee a schema-valid result on an unmodified blueprint.
 *
 * @fontosdk
 *
 * @throws {@link Error}
 * If the nodeTypes of the first and second node differ
 *
 * @param characterDataNodeToMove - The node to move characterData from
 * @param startOffset             - The start from where to move
 * @param endOffset               - The end of the moving
 * @param blueprint               - The blueprint in which to perform the move
 * @param newParent               - The target of the move
 * @param destinationOffset       - The offset to start inserting the moved text from
 */
export default function unsafeMoveCharacterData(characterDataNodeToMove: FontoCharacterDataNode, startOffset: number, endOffset: number, blueprint: Blueprint, newParent: FontoCharacterDataNode, destinationOffset: number): void;
