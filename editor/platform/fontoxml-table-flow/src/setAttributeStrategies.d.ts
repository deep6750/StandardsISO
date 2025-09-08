import type Blueprint from 'fontoxml-blueprints/src/Blueprint';
import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type { TableDataObject, TablePartSpecification } from './types';
/**
 * @remarks
 * Sets an attribute based on a boolean value on the context node.
 *
 * @fontosdk importable
 *
 * @param attributeName - The name of the attribute to be set
 * @param valueName     - The name of the value to look for in the specification
 * @param defaultValue  - The default value when the value is not present in the specification or null
 *                        when no attribute should be set
 * @param trueValue     - The value to be set on the attribute when the value in the specification is
 *                        true
 * @param falseValue    - The value to be set on the attribute when the value in the specification is
 *                        false
 */
export declare function createBooleanValueAsAttributeStrategy<TSpecification extends TablePartSpecification>(attributeName: string, valueName: keyof TSpecification, defaultValue: boolean | null, trueValue: string, falseValue: string): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    specification: TSpecification;
    /**
     * @fontosdk
     */
    forceSettingAttributes?: boolean;
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Sets an attribute based on a string value on the context node.
 *
 * @fontosdk importable
 *
 * @param attributeName       - The name of the attribute to be set
 * @param valueName           - The name of the value to look for in the specification
 * @param defaultValue        - The default value when the value is not present in the specification or
 *                              null when no attribute should be set
 * @param mapToAttributeValue - The function to get the attribute value by specification value
 */
export declare function createStringValueAsAttributeStrategy<TSpecification extends TablePartSpecification, K extends keyof TSpecification>(attributeName: string, valueName: K, defaultValue?: string | null, mapToAttributeValue?: (value: TSpecification[K]) => string | undefined): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    specification: TSpecification;
    /**
     * @fontosdk
     */
    forceSettingAttributes?: boolean;
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Sets an attribute based on a number value on the context node.
 *
 * @fontosdk importable
 *
 * @param attributeName - The name of the attribute to be set
 * @param valueName     - The name of the value to look for in the specification
 * @param defaultValue  - The default value when the value is not present in the specification or null
 *                        when no attribute should be set
 */
export declare function createNumberValueAsAttributeStrategy<TSpecification extends TablePartSpecification>(attributeName: string, valueName: keyof TSpecification, defaultValue: number | null): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    specification: TSpecification;
    /**
     * @fontosdk
     */
    forceSettingAttributes?: boolean;
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Sets column name(s) to a cell of the column(s) it is located in. When the cell
 * does not span any columns, only the name will be set (in CALS: "colname"). When
 * a cell does span over columns, the name of the column in which the origin of the
 * cell lies (in CALS: "namest") and the name of the column in which the spanning
 * cell ends (in CALS: "nameend") are set.
 *
 * @fontosdk importable
 *
 * @param attributeName      - The name of the attribute that denotes the column name
 * @param attributeNameStart - The name of the attribute that denotes the start column name
 * @param attributeNameEnd   - The name of the attribute that denotes the end column name
 */
export declare function createColumnNameAsAttributeStrategy(attributeName: string, attributeNameStart: string, attributeNameEnd: string): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    size: {
        /**
         * @fontosdk
         */
        columns: number;
        /**
         * @fontosdk
         */
        rows: number;
    };
    /**
     * @fontosdk
     */
    columnIndex: number;
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Sets the row span as an attribute on a cell. This strategy can be configured to
 * not count the current row (in CALS: morerows).
 *
 * @fontosdk importable
 *
 * @param attributeName        - The name of the attribute to be set
 * @param doNotCountCurrentRow - True if only the "extra" rows should be expressed in this attribute
 */
export declare function createRowSpanAsAttributeStrategy(attributeName: string, doNotCountCurrentRow?: boolean): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    size: {
        /**
         * @fontosdk
         */
        columns: number;
        /**
         * @fontosdk
         */
        rows: number;
    };
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Sets the column span as an attribute on a cell. This strategy can be configured
 * to not count the current column.
 *
 * @fontosdk importable
 *
 * @param attributeName           - The name of the attribute to be set
 * @param doNotCountCurrentColumn - True if only the "extra" columns should be expressed in this
 *                                  attribute
 */
export declare function createColumnSpanAsAttributeStrategy(attributeName: string, doNotCountCurrentColumn?: boolean): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    size: {
        /**
         * @fontosdk
         */
        columns: number;
        /**
         * @fontosdk
         */
        rows: number;
    };
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Sets an attribute with a given value if the cell is located a header.
 *
 * @fontosdk importable
 *
 * @param attributeName - The name of the attribute to be set
 * @param value         - The value to set
 */
export declare function createHeaderDefinitionAsAttributeStrategy(attributeName: string, value: string): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    rowIndex: number;
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Sets an attribute with a given value if the cell is not located in a header.
 *
 * @fontosdk importable
 *
 * @param attributeName - The name of the attribute to be set
 * @param value         - The value to set
 */
export declare function createNormalDefinitionAsAttributeStrategy(attributeName: string, value: string): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    rowIndex: number;
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Sets an attribute denoting the column number on a column specification.
 *
 * @fontosdk importable
 *
 * @param attributeName - The name of the attribute to be set
 * @param offset        - The offset to add to the column index
 */
export declare function createColumnNumberAsAttributeStrategy(attributeName: string, offset: number): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
    /**
     * @fontosdk
     */
    columnIndex: number;
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Set the column count of the table on the context node.
 *
 * @fontosdk importable
 *
 * @param attributeName - The name of the attribute to be set
 */
export declare function createColumnCountAsAttributeStrategy(attributeName: string): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
}, data: TableDataObject, blueprint: Blueprint) => void;
/**
 * @remarks
 * Set the row count of the table on the context node.
 *
 * @fontosdk importable
 *
 * @param attributeName - The name of the attribute to be set
 */
export declare function createRowCountAsAttributeStrategy(attributeName: string): (context: {
    /**
     * @fontosdk
     */
    node: FontoElementNode;
}, data: TableDataObject, blueprint: Blueprint) => void;
