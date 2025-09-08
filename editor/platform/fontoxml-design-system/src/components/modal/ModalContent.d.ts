import type { FC, ReactNode } from 'react';
import type { FdsAlignItems, FdsFlexDirection, FdsFlexValue, FdsIsScrollContainer, FdsJustifyContent, FdsPaddingSize, FdsSpaceSize } from '../../types';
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
     * @fontosdk
     */
    flexDirection?: FdsFlexDirection;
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
 * An arbitrary modal container which draws a border around it to create a
 * separated "box". ModalContent containers can be nested inside each other to
 * create the desired composition, while the component handles which borders to
 * draw.
 *
 * Should be used as a direct child of {@link ModalBody} (but after {@link
 * ModalBodyToolbar}) or another {@link ModalContent}.
 *
 * @see {@link fds-playground/modal}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ModalContent: FC<Props>;
export default ModalContent;
