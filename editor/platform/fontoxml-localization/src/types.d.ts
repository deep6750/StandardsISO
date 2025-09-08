/**
 * Options controlling a single localization request.
 *
 * @fontosdk
 */
export declare type LocalizationOptions = {
    /**
     * If set, overrides the `preferred-locales` configured through the
     * {@link configurationManager} by prepending the given locales.
     *
     * The effect is that these locales will be tried first for the requested
     * message, falling back to the configured locales if no localization could
     * be found.
     *
     * To ensure consistency for users, we recommend sticking to a single
     * locale for all UI elements. An exception could be made for text shown
     * in the content view that are intended to appear as part of the content,
     * such as generated numbering labels. Such messages should match either the
     * UI locale or that corresponding to the content itself.
     *
     * @fontosdk
     */
    preferredLocales?: string[];
};
