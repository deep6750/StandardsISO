import type { FontoNode, FontoRange } from 'fontoxml-dom-utils/src/types';
import type Blueprint from './Blueprint';
import BlueprintRange from './BlueprintRange';
import type readOnlyBlueprint from './readOnlyBlueprint';
/**
 * @remarks
 * Represents the selection in a blueprint. Instances of BlueprintSelection are
 * used by custom mutations.
 *
 * This class extends {@link BlueprintRange}
 *
 * @fontosdk importable
 */
declare class BlueprintSelection extends BlueprintRange {
    private constructor();
    /**
     * @remarks
     * If a selection is backwards, its direction is considered to run from the
     * end to the start position.
     *
     * This occurs when the end user inverts the selection, by using shift+arrow
     * left for example.
     *
     * This does not mean, however, that inverting the selection places the
     * start after the end. The start of a range is **always** before the end.
     *
     * @fontosdk
     */
    isBackwards: boolean;
    /**
     * @remarks
     * Sets the start position of a range to a given node and a given offset inside
     * that node.
     *
     * @fontosdk
     *
     * @param node   - The node to start from
     * @param offset - The offset at which to start the range
     */
    setStart(node: FontoNode, offset: number): void;
    /**
     * @remarks
     * Sets the start position of a range to a given node and a given offset inside
     * that node.
     *
     * @fontosdk
     *
     * @param node   - The node to end the range at
     * @param offset - The offset at which to end the range
     */
    setEnd(node: FontoNode, offset: number): void;
    /**
     * @remarks
     * Create a new range with the same boundary points.
     *
     * @fontosdk
     *
     * @returns The clone.
     */
    cloneRange(): BlueprintSelection;
    /**
     * @remarks
     * Create a new selection range from another range.
     *
     * @fontosdk
     *
     * @param blueprint -
     * @param range     -
     */
    static createFromRange(blueprint: Blueprint | typeof readOnlyBlueprint, range: FontoRange | null): BlueprintSelection;
}
export default BlueprintSelection;
