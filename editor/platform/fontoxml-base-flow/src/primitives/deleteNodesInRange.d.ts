import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Delete the contents of this range.
 *
 * @fontosdk
 *
 * @param rangeToDelete - The range which contents to delete
 * @param blueprint     - The blueprint to which changes should be committed
 * @param format        - The format containing the validator and synthesizer to use.
 *
 * @returns Whether the delete was successful, and the blueprint has been modified
 */
export default function deleteNodesInRange(rangeToDelete: BlueprintRange, blueprint: Blueprint, format: Format): boolean;
