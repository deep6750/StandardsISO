import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * If the given position does not allow text insertion (via
 * createDefaultTextContainer), move it to the next that does.
 *
 * @fontosdk
 *
 * @param position  - The position to create the defaultTextContainer in
 * @param blueprint - The blueprint to create the textContainer in
 * @param format    - The format to use to retrieve the metadata
 */
export default function movePositionToTextInsertionPoint(position: BlueprintPosition, blueprint: Blueprint, format: Format): boolean;
