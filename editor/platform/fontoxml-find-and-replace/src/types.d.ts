import type { ComponentProps, ReactNode } from 'react';
import type { FdsConnotation, FdsIconName, FdsMessage, FdsStateMessageConnotation, FdsTitle, FdsVisual } from 'fontoxml-design-system/src/types';
import type { HierarchyNodeId } from 'fontoxml-documents/src/types';
import type { CvkDirection } from 'fontoxml-families/src/types';
import type StructureView from 'fontoxml-structure/src/StructureView';
/**
 * @remarks
 * Defines the shape of the {@link
 * ConfigurationValueTypes."find-and-replace-configuration"}. Create a new object
 * with the properties as described.
 *
 * @fontosdk importable
 */
export declare type FindAndReplaceConfiguration = {
    /**
     * @remarks
     * Enable the Replace all functionality. Accepts one of the following values:
     * 'all', 'single' and 'none'. Defaults to 'all', to display both the replace
     * (single) and replace all options. When 'single' is specified, only the replace
     * (single) option will be displayed. If 'none' is specified, the entire replace
     * tab will be hidden from the sidebar and the replace text link will be removed
     * from the search dropdown.
     *
     * @fontosdk
     */
    enableReplace?: 'all' | 'none' | 'single';
    /**
     * @remarks
     * Enable the presearch, ensures not all documents will be searched through, but
     * only the related documents. This will use the standard POST /documents/presearch
     * contract. Defaults to `false`.
     *
     * @fontosdk
     */
    enablePresearch?: boolean;
    /**
     * @remarks
     * Find and Replace will not search additional hierarchy nodes or request
     * new document loads after this number of results has been reached or
     * exceeded. By default this is set to '-1' which disables the maximum
     * limit.
     *
     * @fontosdk
     */
    maximumNumberOfFindResults?: number;
};
