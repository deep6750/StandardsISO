import type { FC, ReactNode } from 'react';
import type { FdsPaddingSize } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The (child) index of the <Slide /> component you want to show. Zero-based.
     *
     * @fontosdk
     */
    activeSlideIndex: number;
    /**
     * @remarks
     * When using a function, the argument of that function is an object with an
     * isTransitioning parameter.
     *
     * @fontosdk
     */
    children: ReactNode;
    /**
     * @remarks
     * The maximum duration in ms of transitioning between two arbitrary slides.
     * Normally, the transition between two adjacent slides is 250ms, this is
     * multiplied by the number of slides to transition, and maxed to whatever you
     * specify here. Defaults to 1000.
     *
     * @fontosdk
     */
    maxTransitionDurationInMs?: number;
    /**
     * @remarks
     * Callback that is called whenever a slide transition ends and after Slider has
     * re-rendered with isTransitioning set to false. Useful to focus a ref in a slide
     * that has just transitioned.
     *
     * @fontosdk
     */
    onTransitionEnd?: () => void;
    /**
     * {@inheritDoc ../../types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
};
/**
 * @remarks
 * Slider creates a full size container (with flex: 1) in which child {@link Slide}
 * components should be placed. It shows a single {@link Slide} at once, based on
 * the activeSlideIndex prop. Whenever that prop changes after the initial render,
 * a dynamic CSS animation is used to translate each slide on the x-axis.
 *
 * @see {@link fds-playground/slider}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Slider: FC<Props>;
export default Slider;
