import type { HTMLAttributes, ReactNode } from 'react';
import type { FdsAlignItems, FdsAlignSelf, FdsApplyCssProp, FdsFlexDirection, FdsFlexValue, FdsFlexWrap, FdsIsScrollContainer, FdsJustifyContent, FdsOnRefCallback, FdsPaddingSize, FdsSpaceSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsAlignItems}
     *
     * @fontosdk
     */
    alignItems?: FdsAlignItems;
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
     * {@inheritDoc ../../types#FdsFlexDirection}
     *
     * @fontosdk
     */
    flexDirection?: FdsFlexDirection;
    /**
     * {@inheritDoc ../../types#FdsFlexWrap}
     *
     * @fontosdk
     */
    flexWrap?: FdsFlexWrap;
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
     * {@inheritDoc ../../types#FdsJustifyContent}
     *
     * @fontosdk
     */
    justifyContent?: FdsJustifyContent;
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
     * {@inheritDoc ../../types#FdsSpaceSize}
     *
     * @fontosdk
     */
    spaceSize?: FdsSpaceSize;
};
/**
 * @remarks
 * One of the two basic layout container components (the other is {@link Block}).
 *
 * Flex is intended to be used as an easy intermediate component when declaring the
 * layout of a custom component. It layouts its children using CSS' (inline) flex
 * flow and can be customized with commonly used props or if need be, with custom
 * styles through its 'applyCss' prop.
 *
 * Next to the Flex specific props, any other prop you pass to Flex is directly set
 * to the rendered element. This means things like data-* attributes, or (React)
 * event handlers like onClick can be used as well. Anything that is valid on a div
 * element in JSX can be passed to Flex.
 *
 * @see {@link fds-playground/flex}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Flex: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLElement> & Props & import("react").RefAttributes<HTMLElement>>;
export default Flex;
