import type { FC } from 'react';
import type { FdsOnClickCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick?: FdsOnClickCallback;
};
/**
 * @remarks
 * Renders the Fonto logo in an appropriate color based on the theme and where it
 * is rendered.
 *
 * @see {@link fds-playground/fonto-logo}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const FontoLogo: FC<Props>;
export default FontoLogo;
