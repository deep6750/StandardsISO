import type { HTMLAttributes, ReactNode } from 'react';
import type { FdsAlignSelf, FdsApplyCssProp, FdsFlexValue, FdsIsScrollContainer, FdsOnRefCallback, FdsPaddingSize, FdsSpaceHorizontalSize, FdsSpaceVerticalSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsAlignSelf}
     *
     * @fontosdk
     */
    alignSelf?: FdsAlignSelf;
    /**
     * {@inheritDoc ../../types#FdsApplyCssProp}
     *
     * @fontosdk
     */
    applyCss?: FdsApplyCssProp;
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsFlexValue}
     *
     * @fontosdk
     */
    flex?: FdsFlexValue;
    /**
     * @remarks
     * Use CSS display: inline-block instead of block when set to true.
     *
     * @fontosdk
     */
    isInline?: boolean;
    /**
     * {@inheritDoc ../../types#FdsIsScrollContainer}
     *
     * @fontosdk
     */
    isScrollContainer?: FdsIsScrollContainer;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * {@inheritDoc ../../types#FdsSpaceHorizontalSize}
     *
     * @fontosdk
     */
    spaceHorizontalSize?: FdsSpaceHorizontalSize;
    /**
     * {@inheritDoc ../../types#FdsSpaceVerticalSize}
     *
     * @fontosdk
     */
    spaceVerticalSize?: FdsSpaceVerticalSize;
};
/**
 * @remarks
 * One of the two basic layout container components (the other is {@link Flex}).
 *
 * Block is intended to be used as an easy intermediate component when declaring
 * the layout of a custom component. It layouts its children using CSS' (inline)
 * block flow and can be customized with commonly used props or if need be, with
 * custom styles through its 'applyCss' prop.
 *
 * Next to the Block specific props, any other prop you pass to Block is directly
 * set to the rendered element. This means things like data-* attributes, or (React)
 * event handlers like onClick can be used as well. Anything that is valid on a div
 * element in JSX can be passed to Block.
 *
 * @see {@link fds-playground/block}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Block: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLElement> & Props & import("react").RefAttributes<HTMLElement>>;
export default Block;
