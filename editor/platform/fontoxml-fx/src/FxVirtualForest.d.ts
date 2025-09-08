import type { ReactElement } from 'react';
import { Component } from 'react';
import type { FdsIdToScrollIntoView, FdsOnRefCallback, FdsPaddingSize, FdsSpaceVerticalSize } from 'fontoxml-design-system/src/types';
import Notifier from 'fontoxml-utils/src/Notifier';
import type { FxOnVirtualForestItemClickCallback, FxRenderVirtualForestItemCallbackParameters, FxVirtualForestItem } from './types';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * Identifier that is used to key the state for this instance with.
     * Used so the state of the instance (e.g. collapsed state of entries)
     * can be maintained over multiple mounts/unmounts of the component.
     * Note that the state will never be cleared until the Editor is closed.
     *
     * @fontosdk
     */
    instanceId: string;
    /**
     * @remarks
     * An estimation of the average height of the elements/components
     * returned from "renderItem". FxVirtualForest will use this to
     * determine the height of the vertical scrollbar and to more
     * accurately scroll items into view. When an item is measured,
     * FxVirtualForest will use the measured height instead of the
     * estimated height. To ensure your items are measured by
     * FxVirtualForest, use the onRef callback provided by "renderItem".
     * If your items change height dynamically, make sure to call
     * the measureItem callback provided by "renderItem". See the
     * "renderItem" docs below for more info.
     *
     * @fontosdk
     */
    estimatedItemHeight: number;
    /**
     * {@inheritDoc fds/types#FdsIdToScrollIntoView}
     *
     * @fontosdk
     */
    idToScrollIntoView?: FdsIdToScrollIntoView;
    /**
     * {@inheritDoc fds/types#FdsItemKeyToUseAsId}
     *
     * @fontosdk
     */
    itemKeyToUseAsId?: string;
    /**
     * @remarks
     * An arbitrary set of items, each item should at least include the
     * property set as "itemKeyToUseAsId" and children.
     *
     * @fontosdk
     */
    forest: FxVirtualForestItem[];
    /**
     * {@inheritDoc FxOnVirtualForestItemClickCallback}
     *
     * @fontosdk
     */
    onItemClick?: FxOnVirtualForestItemClickCallback;
    /**
     * {@inheritDoc fds/types#FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef?: FdsOnRefCallback;
    /**
     * {@inheritDoc fds/types#FdsPaddingSize}
     *
     * @fontosdk
     */
    paddingSize?: FdsPaddingSize;
    /**
     * @remarks
     * A callback that is called for each item in the forest array which
     * renders the item.
     *
     * @fontosdk
     *
     * @param parameters -
     */
    renderItem({ key, isCollapsed, item, level, measureItem, onClick, onIsCollapsedChange, onRef, }: FxRenderVirtualForestItemCallbackParameters): ReactElement;
    /**
     * {@inheritDoc fds/types#FdsSpaceVerticalSize}
     *
     * @fontosdk
     */
    spaceVerticalSize?: FdsSpaceVerticalSize;
};
/**
 * @remarks
 * FxVirtualForest flattens a given forest into a list and passes it to {@link VirtualList}
 * for rendering and it also tracks the collapsed state for each item in the forest.
 *
 * Additionally, FxVirtualForest supports scrolling items into view. By changing the
 * "idToScrollIntoView" prop, FxVirtualForest will scroll the item with that id into
 * view.
 *
 * Make sure to implement the onRef callback and call the measureItem callback when
 * needed to allow FxVirtualForest to accurately scroll to items. Both are provided as
 * parameters to renderItem. See the renderItem API docs below for more info.
 *
 * FxVirtualForest renders a container that is stretched to the maximum available
 * height using flexbox. Make sure the parent of FxVirtualForest is a {@link Flex}
 * component or is using the {@link flex} styling mixin.
 *
 * @fontosdk importable
 */
declare class FxVirtualForest extends Component<Props> {
    private constructor();
}
export default FxVirtualForest;
