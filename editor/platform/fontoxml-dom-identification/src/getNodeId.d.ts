import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { NodeId } from './types';
/**
 * @remarks
 * Get the existing node ID for the given node or generate a new one if none has
 * been set
 *
 * @fontosdk importable
 *
 * @param node - A node from which to get a nodeId
 *
 * @returns The unique id for a node
 */
export default function getNodeId(node: FontoNode): NodeId;
