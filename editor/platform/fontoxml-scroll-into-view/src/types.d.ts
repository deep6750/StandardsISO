/**
 * @fontosdk importable
 */
export declare type ScrollIntoViewOptions = {
    /**
     * Either 'top', 'bottom' or 'center'. If unspecified, scrolls the least
     * amount necessary to bring the target into the viewport.
     *
     * @fontosdk
     */
    alignTo?: 'bottom' | 'center' | 'top';
    /**
     * If false, only scrolls if the target is not already in view.
     *
     * @fontosdk
     */
    forceScroll?: boolean;
    /**
     * If set, offsets the top of the target downward by the given number of
     * pixels.
     *
     * @fontosdk
     */
    offsetFromTop?: number;
    /**
     * If set, overrides the height of the target.
     *
     * @fontosdk
     */
    targetHeight?: number;
    /**
     * Number of pixels by which to shrink the viewport area. Can be used to
     * keep the target some distance away from the edges.
     *
     * @fontosdk
     */
    padding?: number | {
        /**
         * @fontosdk
         */
        top?: number;
        /**
         * @fontosdk
         */
        left?: number;
        /**
         * @fontosdk
         */
        bottom?: number;
        /**
         * @fontosdk
         */
        right?: number;
    };
    /**
     * If true and the target is larger than the viewport, scrolling keeps
     * the top of the target in view rather than the bottom.
     *
     * @fontosdk
     */
    preferTop?: boolean;
};
