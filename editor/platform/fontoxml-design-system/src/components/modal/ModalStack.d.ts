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
 * A container component used when rendering multiple {@link Modal} components on
 * top of each other. Generally rendering multiple {@link Modal} components within
 * the same context should be avoided, however in some cases this can't be avoided.
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ModalStack: FC<Props>;
export default ModalStack;
