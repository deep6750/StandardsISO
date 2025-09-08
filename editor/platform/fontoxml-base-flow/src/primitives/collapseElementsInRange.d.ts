import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintRange from 'fontoxml-blueprints/src/BlueprintRange';
import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @remarks
 * Collapses the given elements on those parts that overlap the given range,
 * ensuring that no part of rangeToCollapseIn is covered by the elementsToCollapse
 * afterwards.
 *
 * As the default behavior is to leave positions on the left side of any splits, an
 * optional range can be passed in, which will be moved into the collapsed part if
 * its positions fall on the edges.
 *
 * @fontosdk
 *
 * @param rangeToCollapseIn  - The range to collapse on
 * @param elementsToCollapse - The elements which should be (partially) collapsed
 * @param blueprint          - The blueprint in which to perform the operation
 * @param format             - The format used to validate the result
 * @param resultingRange     - Range to adjust for the collapse operation, keeping positions in place
 *                             relative to the collapsed elements' children.
 *
 * @returns Whether the operation was successful.
 */
export default function collapseElementsInRange(rangeToCollapseIn: BlueprintRange, elementsToCollapse: FontoElementNode[], blueprint: Blueprint, format: Format, resultingRange?: BlueprintRange): boolean;
