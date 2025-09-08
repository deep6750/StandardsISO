import type { JsonMl } from 'fontoxml-dom-utils/src/types';
import type { JsonMlRenderer, NodeProxy } from 'fontoxml-templated-views/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * Create a JsonML fragment which appears as a frame in the rendered document.
 *
 * For use by elements configured using {@link configureAsObject}.
 *
 * @fontosdk importable
 *
 * @param innerJsonMl   - The JsonML to place inside the frame
 * @param sourceNode    -
 * @param renderer      -
 * @param visualization - Visualization options to use for the frame
 */
export default function createFrameJsonMl(innerJsonMl: JsonMl, sourceNode: NodeProxy, renderer: JsonMlRenderer, visualization: CvkOptions & {
    /**
     * @fontosdk
     */
    isReadOnly?: boolean;
}): JsonMl;
