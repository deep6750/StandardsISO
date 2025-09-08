import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type BlueprintRange from './BlueprintRange';
import type { IDomFacade } from './types';
/**
 * @remarks
 * A blueprintPosition represents a position under a Node, in the DOM. Unlike
 * ranges, it is not updated by dom changes: an offset which is out of range for
 * the containing node is accepted.
 *
 * Use the static from\* functions to create an instance of a BlueprintPosition.
 *
 * @fontosdk importable
 */
declare class BlueprintPosition {
    private constructor();
    /**
     * @remarks
     * The container of this position
     *
     * @fontosdk
     */
    get parentNode(): FontoNode;
    /**
     * @remarks
     * The node after this position
     *
     * @fontosdk
     */
    get nextSibling(): FontoNode | null;
    /**
     * @remarks
     * The node before this position
     *
     * @fontosdk
     */
    get previousSibling(): FontoNode | null;
    /**
     * @remarks
     * The container of this position
     *
     * @fontosdk
     */
    get container(): FontoNode;
    /**
     * @remarks
     * The offset of this position
     *
     * @fontosdk
     */
    get offset(): number;
    /**
     * @remarks
     * The data of the container of this position, if it is inside a data node
     *
     * @fontosdk
     */
    get data(): string;
    /**
     * @remarks
     * Move this position to be before the given reference node
     *
     * @fontosdk
     *
     * @param parentNode    -
     * @param referenceNode -
     */
    setRelativeToNodes(parentNode: FontoNode, referenceNode: FontoNode | null): boolean;
    /**
     * @remarks
     * Move this position to be at the given offset
     *
     * @fontosdk
     *
     * @param container -
     * @param offset    -
     *
     * @returns This method returns false if the position is out-of-range
     */
    setAtOffset(container: FontoNode, offset: number): boolean;
    /**
     * @remarks
     * Move this position to be before the given node
     *
     * @fontosdk
     *
     * @param node -
     *
     * @returns This method returns false if the given node has no parentNode
     */
    setBefore(node: FontoNode): boolean;
    /**
     * @remarks
     * Move this position to be after the given node
     *
     * @fontosdk
     *
     * @param node -
     *
     * @returns This method returns false if the given node has no parentNode
     */
    setAfter(node: FontoNode): boolean;
    /**
     * @remarks
     * Move this position to be at the begin of the given node
     *
     * @fontosdk
     *
     * @param node -
     */
    setAtBegin(node: FontoNode): boolean;
    /**
     * @remarks
     * Move this position to be at the end of the given node
     *
     * @fontosdk
     *
     * @param node -
     */
    setAtEnd(node: FontoNode): boolean;
    /**
     * @remarks
     * Clone this position
     *
     * @fontosdk
     */
    clone(): BlueprintPosition;
    /**
     * @remarks
     * Create a {@link BlueprintPosition} from a reference node.
     *
     * @fontosdk
     *
     * @param container     -
     * @param referenceNode -
     * @param blueprint     -
     */
    static fromReferenceNode(container: FontoNode, referenceNode: FontoNode | null, blueprint: IDomFacade): BlueprintPosition;
    /**
     * @remarks
     * Create a {@link BlueprintPosition} from an offset
     *
     * @fontosdk
     *
     * @param container -
     * @param offset    -
     * @param blueprint -
     */
    static fromOffset(container: FontoNode, offset: number, blueprint: IDomFacade): BlueprintPosition;
    /**
     * @remarks
     * Create a {@link BlueprintPosition} positioned at the start of the given range
     *
     * @fontosdk
     *
     * @param range     -
     * @param blueprint -
     */
    static fromRangeStart(range: BlueprintRange, blueprint: IDomFacade): BlueprintPosition;
    /**
     * @remarks
     * Create a {@link BlueprintPosition} positioned at the end of the given range
     *
     * @fontosdk
     *
     * @param range     -
     * @param blueprint -
     */
    static fromRangeEnd(range: BlueprintRange, blueprint: IDomFacade): BlueprintPosition;
}
export default BlueprintPosition;
