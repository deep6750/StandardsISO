import type { FC, ReactNode } from 'react';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
};
/**
 * @remarks
 * Slide is a container for whatever you want to transition within a {@link
 * Slider}. It should be used as a direct child of a {@link Slider} component. The
 * paddingSize prop of {@link Slider} is applied to each {@link Slide}
 * automatically.
 *
 * @see {@link fds-playground/slider}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Slide: FC<Props>;
export default Slide;
