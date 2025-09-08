import type { FC } from 'react';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The URL of the image.
     *
     * @fontosdk
     */
    src: string;
};
/**
 * @remarks
 * An image that can be placed in an arbitrary container, which will always stay
 * contained within the dimensions of this container. ContainedImage never
 * stretches beyond the original image size.
 *
 * Generally ContainedImage is used when it's required to see the full dimensions
 * of the image. When showing an image in a (small) preview, it's generally more
 * visually appealing to cover the whole list item or element in which the image is
 * rendered. In this case, consider using {@link CoveredImage} instead.
 *
 * @see {@link fds-playground/contained-image}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ContainedImage: FC<Props>;
export default ContainedImage;
