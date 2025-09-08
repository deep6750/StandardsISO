/**
 * @remarks
 * Shallowly compares the keys and values of two objects with each other.
 *
 * Note that this utility should only be used for simple comparison usages. When
 * comparing prototypes like dates, arrays or nested objects, it's important to
 * know that JavaScript compares these by reference. Even though two objects have
 * the exact same properties and values, if they're both created at a different
 * point in the code they won't point to the same location in memory. In these
 * cases you might need to do a manual deep comparison.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param object1 - Object to compare to "object2".
 * @param object2 - Object to compare to "object1".
 *
 * @returns Whether or not the objects shallowly differ from each other. Returns true if the objects
 * are different, returns false if they're the same.
 */
declare function shallowCompareObjects<T = unknown>(object1: {
    /**
     * @fontosdk
     */
    [key: string]: T;
}, object2: {
    /**
     * @fontosdk
     */
    [key: string]: T;
}): boolean;
export default shallowCompareObjects;
