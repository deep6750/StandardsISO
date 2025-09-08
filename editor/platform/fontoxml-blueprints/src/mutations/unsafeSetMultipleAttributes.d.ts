import type { FontoElementNode } from 'fontoxml-dom-utils/src/types';
import type Blueprint from '../Blueprint';
/**
 * @remarks
 * Add the provided attributes to the element in the blueprint.
 *
 * Unsafe, do not use directly. The "unsafe" part in this function only refers to
 * the fact that the function does not do any validation, in contrast to primitives
 * that always guarantee a schema-valid result on an unmodified blueprint.
 *
 * @fontosdk
 *
 * @param element    - The element to add the attributes to
 * @param attributes - An object with key value pairs for attributes
 * @param blueprint  - The blueprint to add the attributes to
 */
export default function unsafeSetMultipleAttributes(element: FontoElementNode, attributes: {
    /**
     * @fontosdk
     */
    [key: string]: string;
}, blueprint: Blueprint): void;
