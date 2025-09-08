import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type Blueprint from '../Blueprint';
import type BlueprintPosition from '../BlueprintPosition';
/**
 * @remarks
 * Inserts an amount of nodes on the given position. If the position happens to be
 * a characterData node, the characterData node is split to make way for the node.
 *
 * Unsafe, do not use directly. The "unsafe" part in this function only refers to
 * the fact that the function does not do any validation, in contrast to primitives
 * that always guarantee a schema-valid result on an unmodified blueprint.
 *
 * @fontosdk
 *
 * @param nodesToInsert    - The nodes which should be inserted
 * @param positionToInsert - The position at which the node should be inserted
 * @param blueprint        - The blueprint in which the insertion should take place
 */
export default function unsafeInsertNodes(nodesToInsert: FontoNode[], positionToInsert: BlueprintPosition, blueprint: Blueprint): void;
