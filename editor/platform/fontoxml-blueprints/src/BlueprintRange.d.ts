import type { FontoNode, FontoRange } from 'fontoxml-dom-utils/src/types';
import type Blueprint from './Blueprint';
import type readOnlyBlueprint from './readOnlyBlueprint';
/**
 * @remarks
 * Represents a range in a blueprint
 *
 * A blueprint performs edits a vanilla range cannot respond to, examples are:
 * edits in the order of start and end: a normal range will mirror itself, it will
 * not mirror if the edits only took place in the blueprint.
 *
 * Also, setStartBefore like functions will also not work.
 *
 * Use this for using ranges in blueprints. Edits in the blueprint will affect this
 * range.
 *
 * @fontosdk importable
 */
declare class BlueprintRange {
    /**
     * @fontosdk
     */
    collapsed: boolean;
    /**
     * @remarks
     * If true, this range is empty (there is no selection).
     *
     * @fontosdk
     */
    isEmpty: boolean;
    /**
     * @fontosdk
     *
     * @param blueprint - The blueprint in which to consider the range
     */
    constructor(blueprint: Blueprint | typeof readOnlyBlueprint);
    /**
     * @remarks
     * The container of the start of this range
     *
     * @fontosdk
     */
    get startContainer(): FontoNode;
    /**
     * @remarks
     * The offset of the start of the range
     *
     * @fontosdk
     */
    get startOffset(): number;
    /**
     * @fontosdk
     */
    get endContainer(): FontoNode;
    /**
     * @remarks
     * The offset of the end of this range
     *
     * @fontosdk
     */
    get endOffset(): number;
    /**
     * @remarks
     * Constructs a new BlueprintRange from the given Range.
     *
     * @fontosdk
     *
     * @param blueprint - The blueprint on which to create the range.
     * @param range     - A range.
     *
     * @returns The created blueprint range.
     */
    static createFromRange(blueprint: Blueprint | typeof readOnlyBlueprint, range: BlueprintRange | FontoRange | null): BlueprintRange;
    /**
     * @remarks
     * Create a new range with the same boundary points.
     *
     * @fontosdk
     *
     * @returns The clone.
     */
    cloneRange(): BlueprintRange;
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
     * Sets the start position of this Range relative to another Node.
     *
     * @fontosdk
     *
     * @param referenceNode - The node to set the range relative to
     */
    setStartBefore(referenceNode: FontoNode): void;
    /**
     * @remarks
     * Sets the start position of this Range relative to another Node.
     *
     * @fontosdk
     *
     * @param referenceNode - The node to set the range relative to
     */
    setStartAfter(referenceNode: FontoNode): void;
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
     * Sets the end position of this Range relative to another Node.
     *
     * @fontosdk
     *
     * @param referenceNode - The node to set the range relative to
     */
    setEndBefore(referenceNode: FontoNode): void;
    /**
     * @remarks
     * Sets the end position of this Range relative to another Node.
     *
     * @fontosdk
     *
     * @param referenceNode - The node to set the range relative to
     */
    setEndAfter(referenceNode: FontoNode): void;
    /**
     * @remarks
     * Sets the Range to contain the Node and its contents.
     *
     * @fontosdk
     *
     * @param referenceNode - The node to set the range relative to
     */
    selectNode(referenceNode: FontoNode): void;
    /**
     * @remarks
     * Sets the Range to contain the contents of a Node.
     *
     * @fontosdk
     *
     * @param referenceNode - The node to select the contents of
     */
    selectNodeContents(referenceNode: FontoNode): void;
    /**
     * @remarks
     * Collapses the Range to one of its boundary points.
     *
     * @fontosdk
     *
     * @param toStart - Whether to collapse to the start (true) or the end (false)
     */
    collapse(toStart?: boolean): void;
    /**
     * @remarks
     * Find the common ancestor of this range, the first node under which the start and
     * endContainer are contained
     *
     * @fontosdk
     *
     * @returns The common ancestor of the range
     */
    findCommonAncestor(): FontoNode;
}
export default BlueprintRange;
