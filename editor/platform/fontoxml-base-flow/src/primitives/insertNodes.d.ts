import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Insert a set of nodes at the given position. If the position is schema-invalid,
 * the structure is split.
 *
 * If the splitPoint is at the beginning, it will attempt to place the new node
 * before the parentElement and split from there
 *
 * If the insert at this position is invalid, split the parent and try to place it
 * at the split point.
 *
 * After an exit, if the exited node is an empty default textcontainer, it will be
 * removed.
 *
 * @fontosdk
 *
 * @param position            - The position at which to insert
 * @param nodes               - The nodes to insert
 * @param blueprint           - The blueprint to use for the split
 * @param topParent           - The highest parent under which the node should be inserted, or null to
 *                              continue until the document level
 * @param format              - The format to use for retrieving the metadata, validator and
 *                              synthesizer
 * @param positionAfterInsert - The position after the just inserted nodes, will be placed at the other
 *                              half of a split, if it happens
 *
 * @returns Whether the split succeeds
 */
declare function insertNodes(position: BlueprintPosition, nodes: FontoNode[], blueprint: Blueprint, topParent: FontoNode | null, format: Format, positionAfterInsert?: BlueprintPosition): boolean;
export default insertNodes;
