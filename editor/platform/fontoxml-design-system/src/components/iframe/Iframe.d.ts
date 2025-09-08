import type { FC } from 'react';
import type { FdsApplyCssProp, FdsOnRefCallback } from '../../types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * {@inheritDoc ../../types#FdsApplyCssProp}
     *
     * @fontosdk
     */
    applyCss?: FdsApplyCssProp;
    /**
     * @remarks
     * A callback that is called when the iframe is done loading.
     *
     * @fontosdk
     */
    onLoad?: () => void;
    /**
     * {@inheritDoc ../../types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * @remarks
     * The url of the page to embed.
     *
     * @fontosdk
     */
    src: string;
};
/**
 * @remarks
 * Represents a nested browsing context, embedding another HTML page into the
 * current page.
 *
 * @see {@link fds-playground/iframe}
 *
 * @fontosdk importable
 * @category Design system components
 */
declare const Iframe: FC<Props>;
export default Iframe;
