import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { Format } from 'fontoxml-schema-experience/src/format';
/**
 * @fontosdk
 */
declare type ExitNodeUntilOptions = {
    /**
     * Restricts the working of this method to only allow forward (according
     * to document order) exiting.
     *
     * @fontosdk
     */
    allowForward?: boolean;
};
/**
 * @remarks
 * Exit the ancestry of the current position Exiting works as following:
 *
 * ```
 *       O
 *      / \
 *     A   X
 *    / \
 *   B   C
 *      / \
 *     D   E
 * ```
 *
 * Given:
 *
 * - A position under the empty E
 * - A being the node which must be exited The position after A will be the result.
 *
 * However, given:
 *
 * - A position before C
 * - A being the node which must be exited The exit will fail, as the position gets
 *   trapped between B and C.
 *
 * Furthermore, given:
 *
 * - A position between under the empty E
 * - C being the node which must be exited The position after C will be the result,
 *   as it may be reached.
 *
 * When exiting a tree having just one branch, i.e. none of the nodes have
 * siblings, a bias is taken to before. As soon as a choice has to be made, the
 * direction is chosen. Example:
 *
 * ```
 *     A
 *   / |
 *  B  C
 *     |
 *     D
 * ```
 *
 * When exiting from D, exiting C, brings us before C When exiting from D, exiting
 * A, brings us after A, since no direction had to be chosen before
 *
 * @fontosdk
 *
 * @param position             - The position to start exiting from
 * @param blueprint            - The blueprint to perform the exit in
 * @param nodeToExit           - The node which must be exited for this to be successful
 * @param format               - The format to use for detecting detached nodes
 * @param positionAfterExit    - The position at where the exit brought us, before or after the
 *                               nodeToExit
 * @param options              -
 *
 * @returns The success of the exit.
 */
export default function exitNodeUntil(position: BlueprintPosition, blueprint: Blueprint, nodeToExit: FontoNode, format: Format, positionAfterExit: BlueprintPosition, options?: ExitNodeUntilOptions): boolean;
export {};
