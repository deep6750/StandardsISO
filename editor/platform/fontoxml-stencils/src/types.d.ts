import type BlueprintPosition from 'fontoxml-blueprints/src/BlueprintPosition';
import type { FontoNode } from 'fontoxml-dom-utils/src/types';
import type { XPathTest } from 'fontoxml-selectors/src/types';
/**
 * @fontosdk importable
 */
export type { default as AlignedStencil } from './alignment/AlignedStencil';
/**
 * @fontosdk importable
 */
export type { default as Stencil } from './alignment/Stencil';
/**
 * @remarks
 * JsonMl representation of a {@link Stencil}.
 *
 * @fontosdk importable
 */
export declare type StencilJsonMl = string | [
    {
        /**
         * @fontosdk
         */
        bindTo: string;
        /**
         * @fontosdk
         */
        empty?: boolean;
        /**
         * @fontosdk
         */
        required?: boolean;
        /**
         * @fontosdk
         */
        restrictTo?: XPathTest;
        /**
         * @fontosdk
         */
        multiple?: boolean;
        /**
         * @fontosdk
         */
        doesNotContainSelection?: boolean | 'after' | 'before';
    }
] | [
    string,
    {
        /**
         * @fontosdk
         */
        [attributeName: string]: string | {
            /**
             * @fontosdk
             */
            bindTo: string;
            /**
             * @fontosdk
             */
            required?: boolean;
        };
    },
    ...StencilJsonMl[]
] | [
    '!',
    string
] | [
    `?${string}`,
    string
] | [
    string,
    ...StencilJsonMl[]
];
/**
 * @see {@link syncModelToStencil}
 *
 * @fontosdk importable
 */
export declare type StencilModel = {
    /**
     * @fontosdk
     */
    [gapName: string]: BlueprintPosition | FontoNode | FontoNode[] | StencilModel | string;
};
