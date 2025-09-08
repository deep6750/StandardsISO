import type { ReactNode } from 'react';
/**
 * @remarks
 * An alternative to ReactDOM.Children which automatically excludes falsy children:
 * meaning every child that evaluate to false; using !!child, is excluded.
 *
 * @fontosdk importable
 * @category Design system utilities
 */
declare class Children {
    private constructor();
    /**
     * @remarks
     * Convert the given React children to a plain JS array, automatically excluding
     * falsy children: meaning every child that evaluate to false; using !!child, is
     * excluded.
     *
     * @fontosdk
     *
     * @param children - Defaults to an empty array if null/undefined/falsy
     *
     * @returns A plain JS Array of React elements.
     */
    static toArray(children: ReactNode): ReactNode[];
    /**
     * @remarks
     * Count the given React children, automatically excluding falsy children: meaning
     * every child that evaluate to false; using !!child, is excluded.
     *
     * @fontosdk
     *
     * @param children - Defaults to an empty array if null/undefined/falsy
     *
     * @returns The total number of children.
     */
    static count(children: ReactNode): number;
    /**
     * @remarks
     * Loop over the given React children using the given forEachFn, automatically
     * excluding falsy children: meaning every child that evaluate to false; using
     * !!child, is excluded.
     *
     * @fontosdk
     *
     * @param children - Defaults to an empty array if null/undefined/falsy
     * @param filterFn -
     *
     * @returns A plain JS Array of React elements.
     */
    static filter(children: ReactNode, filterFn: (child: ReactNode, index: number) => boolean): ReactNode[];
    /**
     * @remarks
     * Loop over the given React children using the given forEachFn, automatically
     * excluding falsy children: meaning every child that evaluate to false; using
     * !!child, is excluded.
     *
     * @fontosdk
     *
     * @param children  - Defaults to an empty array if null/undefined/falsy
     * @param forEachFn -
     */
    static forEach(children: ReactNode, forEachFn: (child: ReactNode, index: number) => void): void;
    /**
     * @remarks
     * Map the given React children using the given mapFn, automatically excluding
     * falsy children: meaning every child that evaluate to false; using !!child, is
     * excluded.
     *
     * To add/remove certain props on an individual child, use {@link
     * https://facebook.github.io/react/docs/react-api.html#cloneelement |
     * cloneElement}.
     *
     * @fontosdk
     *
     * @param children - Defaults to an empty array if null/undefined/falsy
     * @param mapFn    -
     *
     * @returns A plain JS Array of whatever you want to map each given child too in mapFn.
     */
    static map<MappedChild>(children: ReactNode, mapFn: (child: ReactNode, index: number) => MappedChild): MappedChild[];
}
export default Children;
