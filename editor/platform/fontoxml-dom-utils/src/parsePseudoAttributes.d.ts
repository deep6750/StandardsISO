/**
 * @remarks
 * Parse 'pseudoAttributes', which are used to serialize 'attributes' in the data
 * of processing instructions.
 *
 * @fontosdk importable
 *
 * @param pseudoAttributes -
 *
 * @returns The parsed attributes
 */
export default function parsePseudoAttributes<T = {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
}>(pseudoAttributes: string): {
    [key in keyof T]: string;
};
