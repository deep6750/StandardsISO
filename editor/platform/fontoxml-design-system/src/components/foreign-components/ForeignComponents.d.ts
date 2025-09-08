import type { FC, HTMLAttributes, ReactNode } from 'react';
import type { FdsOnRefCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @fontosdk
     */
    children?: ReactNode;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
};
/**
 * @remarks
 * Use this component to wrap foreign (non-FDS) components when using them in an
 * FDS-based application. This will ensure that things like focus behave as
 * expected and properly interact with FDS components.
 *
 * By default, this renders a block-level div element to wrap the component's
 * children. Any props passed to this component are applied to the div. In cases
 * where you need an inline foreign component, for instance, use something like:
 *
 * ```
 * <ForeignComponents style={{ display: 'inline' }}>
 *     <MyComponent />
 * </ForeignComponents>
 * ```
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const ForeignComponents: FC<HTMLAttributes<HTMLElement> & Props>;
export default ForeignComponents;
