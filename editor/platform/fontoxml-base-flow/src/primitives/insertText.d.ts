import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Insert a piece of text at the specified position
 *
 * @fontosdk
 *
 * @param position           - The position to start inserting in
 * @param blueprint          - The blueprint to consider dom-relations in
 * @param text               - The text to insert
 * @param format             - The format to use
 * @param positionAfterText  - Set to the position directly after the inserted text, always in the
 *                             textNode
 * @param ignoreReadOnly     - For internal use only
 * @param positionBeforeText - For internal use only. Set to the position directly after the inserted
 *                             text, always in the textNode
 *
 * @returns Whether text could be inserted at the given position
 */
export default function insertText(position: BlueprintPosition, blueprint: Blueprint, text: string, format: Format, positionAfterText?: BlueprintPosition, ignoreReadOnly?: boolean, positionBeforeText?: BlueprintPosition): boolean;
