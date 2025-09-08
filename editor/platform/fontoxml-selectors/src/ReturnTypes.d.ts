/**
 * @remarks
 * The JavaScript type to map the XPath return value to.
 *
 * @fontosdk importable
 */
declare enum ReturnTypes {
    /**
     * @remarks
     * Resolve to a number, like `count((1,2,3))` resolves to 3.
     *
     * @fontosdk
     */
    NUMBER = 1,
    /**
     * @remarks
     * Resolve to a string, like `//someElement[1]` resolves to the text content of the
     * first `someElement`.
     *
     * @fontosdk
     */
    STRING = 2,
    /**
     * @remarks
     * Resolve to `true` or `false`, uses the effective boolean value to determine the
     * result. `count(1)` resolves to `true`, `count(())` resolves to `false`.
     *
     * @fontosdk
     */
    BOOLEAN = 3,
    /**
     * @remarks
     * Resolve to all nodes the XPath resolves to. Returns nodes in the order the XPath
     * would. Meaning `(//a, //b)` resolves to all 'A' nodes, followed by all 'B' nodes.
     * `//*[self::a or self::b]` resolves to 'A' and 'B' nodes in document order.
     *
     * @fontosdk
     */
    NODES = 7,
    /**
     * @remarks
     * Resolve to the first node {@link ReturnTypes.NODES} would have resolved
     * to.
     *
     * @fontosdk
     */
    FIRST_NODE = 9,
    /**
     * @remarks
     * Resolve to an array of strings.
     *
     * @fontosdk
     */
    STRINGS = 10,
    /**
     * @remarks
     * Resolve to a JSON object using an algorithm inspired by {@link
     * https://www.w3.org/TR/xslt-xquery-serialization-31/#json-output | XQuery
     * serialization to JSON}.
     *
     * The following transformations are used:
     *
     * - Maps to JavaScript objects, the keys are converted to strings. If this means a
     *   duplicate key occurs, an error is thrown.
     *
     * - XPath arrays are transformed to JavaScript arrays.
     *
     * - Nodes are outputted as nodes.
     *
     * - Numbers, booleans and strings are outputted as their JavaScript counterparts.
     *
     * - Zero length sequences are the null value.
     *
     * - Sequences with a length greater than `1` cause an error.
     *
     * @fontosdk importable
     */
    MAP = 11,
    /**
     * @remarks
     * Resolve to a JSON array using an algorithm inspired by {@link
     * https://www.w3.org/TR/xslt-xquery-serialization-31/#json-output | XQuery
     * serialization to JSON}.
     *
     * The following transformations are used:
     *
     * - XPath arrays (the item created using the `array{...}` or `[...]` syntaxes) are
     *   transformed to JavaScript arrays.
     *
     * - Maps to JavaScript objects, the keys are converted to strings. If this means a
     *   duplicate key occurs, an error is thrown.
     *
     * - Nodes are outputted as nodes.
     *
     * - Numbers, booleans and strings are outputted as their JavaScript counterparts.
     *
     * - Zero length sequences are the `null` value.
     *
     * - Sequences with a length greater than `1` cause an error.
     *
     * @fontosdk
     */
    ARRAY = 12,
    /**
     * @remarks
     * Resolve to an array of numbers.
     *
     * @fontosdk
     */
    NUMBERS = 13,
    /**
     * @remarks
     * Returns all results from the query, as an array of items.
     *
     * Examples:
     *
     * - The query `descendant::node()` will return an empty array, or an array
     *   containing all the descendants of the context item.
     *
     * - The query `substring("A piece of text", 3)` will return an array with
     *   a single string containing the value "piece of text".
     *
     * - The query `1 to 100` will return an array of all integers between 1 and 100.
     *
     * - The query `()` will return an empty array.
     *
     * - The query `map{"a": 1, "b": 2}` will return an array with a single map.
     *
     * - The query `[1,2,3]` will return an array containing another array containing three items.
     *
     * @fontosdk
     */
    ALL_RESULTS = 14,
    ASYNC_ITERATOR = 99
}
export default ReturnTypes;
