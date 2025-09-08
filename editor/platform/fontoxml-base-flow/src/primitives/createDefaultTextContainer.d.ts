import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Creates necessary nodes to insert text at the given position.
 *
 * @fontosdk
 *
 * @param position                - The position to create the defaultTextContainer in
 * @param blueprint               - The blueprint to create the textContainer in
 * @param format                  - The format to use to retrieve the metadata
 * @param positionInTextContainer - If successful, a position in a textNode
 * @param ignoreReadOnly          - For internal use only
 *
 * @returns The result of the creation
 */
export default function createDefaultTextContainer(position: BlueprintPosition, blueprint: Blueprint, format: Format, positionInTextContainer: BlueprintPosition, ignoreReadOnly?: boolean): boolean;
