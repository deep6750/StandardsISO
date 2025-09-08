/**
 * @fontosdk importable
 */
export type { DocumentsHierarchy } from './documentsHierarchy';
/**
 * @remarks
 * The unique ID for a {@link DocumentsHierarchyNode}.
 *
 * The documents hierarchy may contain multiple references to the same document,
 * and the same document may be spread out over multiple hierarchy nodes. To
 * disambiguate cases, operations may be targeted at a specific hierarchy node to
 * ensure the cursor is placed in the correct instance of the document. Operations
 * that modify the hierarchy may also use this information to determine the
 * instance corresponding to the current selection.
 *
 * In cases where the hierarchy node is not specified, Fonto prefers the sheet
 * frame that most recently contained the cursor, and otherwise uses the first
 * instance in the hierarchy.
 *
 * When the hierarchy is rebuilt as a result of operations that modify it, or as a
 * result of documents being reloaded, Fonto will try to reassign IDs for
 * comparable hierarchy nodes (i.e., same source node, or same target) from the
 * previous hierarchy. This way, these IDs provide a convenient handle to minimize
 * updates of derived data and UI in response to hierarchy changes.
 *
 * @see {@link DocumentsHierarchyNode#getId}
 * @see {@link SelectionManager#getFocusedHierarchyNodeId}
 *
 * @fontosdk importable
 */
export declare type HierarchyNodeId = string;
/**
 * @remarks
 * The per-instance generated identifier for a document. This can be used to point
 * to a loaded document. The DocumentId related to a document may change after a
 * refresh of the editor.
 *
 * @fontosdk importable
 */
export declare type DocumentId = string;
/**
 * @remarks
 * Additional metadata about the document. This object can be used to store
 * application specific metadata.
 *
 * @fontosdk importable
 */
export declare type DocumentMetadata = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
};
/**
 *
 * Capability level of a document
 *
 * @remarks
 * This can be of the following types:
 *
 * - `previewable` - the document has been loaded; documents loaded for previews
 *   (such as in the CMS browser) remain at this level.
 * - `operable` - the document is being used in the editor and can be the target of
 *   operations.
 * - `editable` - the document may be modified by operations.
 * - `saveable` - changes to the document can be saved to the CMS.
 *
 * @fontosdk importable
 */
export declare type DocumentCapabilityLevel = 'editable' | 'operable' | 'previewable' | 'saveable';
