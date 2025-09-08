import type { ComponentType } from 'react';
import type { FdsColorName, FdsIconName } from 'fontoxml-design-system/src/types';
/**
 * @fontosdk importable
 */
export declare type NotificationOptions = {
    /**
     * The message displayed in the notification. This will be ignored
     * when a MessageComponent is configured.
     *
     * @fontosdk
     */
    message?: string;
    /**
     * The component is displayed below the title and the icon in the
     * notification.
     *
     * @fontosdk
     */
    MessageComponent?: ComponentType;
    /**
     * The icon displayed in the notification. This should be one of the
     * [Font Awesome](fonto-documentation/docs/configure/learn-more-about/font-awesome.xml)
     * icons. Do not include the fa- prefix, just use the icon names
     * as-is from the documentation.
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * The color displayed in the left of the notification. Check the
     * available colors on our {@link
     * https://fds.playground.fontoxml.com/color-names | playground}.
     *
     * @fontosdk
     */
    colorName?: FdsColorName;
    /**
     * The time in milliseconds to dismiss the notification after
     * triggering.
     *
     * @fontosdk
     */
    dismissAfterMs?: number;
    /**
     * A callback that is called whenever the notification is clicked. We
     * recommend calling the dismiss callback from this onClick handler
     * such that clicking the notification will dismiss it as soon as the
     * corresponding action is started.
     *
     * @fontosdk
     */
    onClick?: () => void;
};
/**
 * @remarks
 * {@link triggerNotification} function returns this object and it includes two
 * callbacks to remove and dismiss the notification. Dismiss will only remove the
 * notification from view, remove will remove it from view and remove it from the
 * Notification Center itself.
 *
 * @fontosdk importable
 */
export declare type TriggerNotificationResult = {
    /**
     * @remarks
     * Removes the notifications
     *
     * @fontosdk
     */
    remove: () => void;
    /**
     * @remarks
     * Dismisses the notifications
     *
     * @fontosdk
     */
    dismiss: () => void;
};
