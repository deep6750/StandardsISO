import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type Blueprint from '../Blueprint';
/**
 * @remarks
 * Moves the specified sequence of nodes to the new position, preserving all
 * positions within the sequence.
 *
 * Should not be used directly. The "unsafe" part in this function only refers to
 * the fact that the function does not do any validation, in contrast to primitives
 * that always guarantee a schema-valid result on an unmodified blueprint.
 *
 * Positions inside the moved subtrees are kept in place. Positions between the
 * moved nodes, including the position just after the last node and optionally the
 * position just before the first, are moved to the new positions of the adjacent
 * nodes.
 *
 * @fontosdk
 *
 * @param firstSibling               - The first node to move
 * @param lastSibling                - The last node to move, must be a sibling following the first, or
 *                                     null to move all siblings from firstSibling until the end of its
 *                                     parent.
 * @param blueprint                  - The blueprint in which to perform the operation
 * @param newParent                  - The node under which to place the nodes
 * @param newReferenceNode           - The node before which to place the nodes, or null to place the
 *                                     nodes at the end of newParent
 * @param includePositionBeforeFirst - Whether to move the position just before the first node to the
 *                                     new parent.
 */
export default function unsafeMoveNodes(firstSibling: FontoNode, lastSibling: FontoNode | null, blueprint: Blueprint, newParent: FontoNode, newReferenceNode: FontoNode | null, includePositionBeforeFirst: boolean): void;
