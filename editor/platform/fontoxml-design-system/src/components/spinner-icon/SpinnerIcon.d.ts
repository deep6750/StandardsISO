import type { FC } from 'react';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The visually presented size of the icon, should be altered to suit the context
     * where the SpinnerIcon is implemented. The possible values are:
     *
     * - 's'
     * - 'm'
     * - 'l'
     *
     * @fontosdk
     */
    size?: 'l' | 'm' | 's';
};
/**
 * @remarks
 * A round spinning icon, used to visualize a loading state. SpinnerIcon can be
 * rendered in different sizes to suit the current context.
 *
 * @see {@link fds-playground/spinner-icon}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const SpinnerIcon: FC<Props>;
export default SpinnerIcon;
