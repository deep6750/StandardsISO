/**
 * @remarks
 * Whether the range on which this annotation is placed is currently visible,
 * partially visible or invisible (as a result of your SX configuration using
 * {@link configureAsRemoved}).
 *
 * We recommend using this and displaying a message inside your card if
 * rangeVisibility !== ReviewRangeVisibility.VISIBLE so users understand
 * why the range of this card is either fully or partially invisible.
 *
 * @fontosdk importable
 **/
declare enum ReviewRangeVisibility {
    PENDING = "PENDING",
    VISIBLE = "VISIBLE",
    PARTIALLY_VISIBLE = "PARTIALLY_VISIBLE",
    INVISIBLE = "INVISIBLE"
}
export default ReviewRangeVisibility;
