/**
 * @remarks
 * An object containing all possible directions and extensions used for the
 * positioner components.
 *
 * @fontosdk importable
 * @category Design system utilities
 */
declare const positioner: {
    /**
     * @remarks
     * Used to position the element to the north of the anchor element (above).
     *
     * @fontosdk
     */
    readonly DIRECTION_NORTH: "north";
    /**
     * @remarks
     * Used to position the element to the east of the anchor element (right).
     *
     * @fontosdk
     */
    readonly DIRECTION_EAST: "east";
    /**
     * @remarks
     * Used to position the element to the south of the anchor element (below).
     *
     * @fontosdk
     */
    readonly DIRECTION_SOUTH: "south";
    /**
     * @remarks
     * Used to position the element to the west of the anchor element (left).
     *
     * @fontosdk
     */
    readonly DIRECTION_WEST: "west";
    /**
     * @remarks
     * Used to extend the element forwards, relative to the position. In case of a
     * direction in the east/west the position will be extended to the bottom. In case
     * of a direction in the north/south the position will be extended to the right.
     *
     * @fontosdk
     */
    readonly EXTENSION_FORWARD: "forward";
    /**
     * @remarks
     * Used to extend the element in the center, relative to the position. In case of a
     * direction in the east/west the position will be centered on the vertical axis
     * (top/bottom). In case of a direction in the north/south the position will be
     * centered on the horizontal axis (left/right).
     *
     * @fontosdk
     */
    readonly EXTENSION_CENTER: "center";
    /**
     * @remarks
     * Used to extend the element backwards, relative to the position. In case of a
     * direction in the east/west the position will be extended to the top. In case of
     * a direction in the north/south the position will be extended to the left.
     *
     * @fontosdk
     */
    readonly EXTENSION_BACKWARD: "backward";
};
export default positioner;
