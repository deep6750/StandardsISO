import type { ComponentType, ReactElement } from 'react';
import type { FdsIconName, FdsLabelValue } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { NodeId } from 'fontoxml-dom-identification/src/types';
import type { XPathQuery, XQExpression } from 'fontoxml-selectors/src/types';
import type Notifier from 'fontoxml-utils/src/Notifier';
/**
 * @remarks
 * Object describing the name and priority of a drag and drop operation to be
 * added.
 *
 * @see {@link addDragAndDropOperation}
 *
 * @fontosdk importable
 */
export declare type StructureDragAndDropOperationConfig = {
    /**
     * @remarks
     * The name of the operation to be added.
     *
     * @fontosdk
     */
    name: string;
    /**
     * @remarks
     * Priority for the operation, controlling in which order each of the added
     * operations are attempted. The first one that works is used.
     *
     * @fontosdk
     */
    priority: number;
};
/**
 * The configuration for the `fontoxml-structure` platform package. Includes a
 * single option: expandItemsUntilLevel, which is defaulted to `null`.
 *
 * @fontosdk importable
 */
export declare type StructureConfiguration = {
    /**
     * Determines how many items are initially expanded. Set to `null` to expand
     * all items.
     *
     * @fontosdk
     */
    expandItemsUntilLevel?: number | null;
};
