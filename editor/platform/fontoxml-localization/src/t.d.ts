import type { LocalizationOptions } from './types';
/**
 * Localize a message
 *
 * @remarks
 * Get the appropriate localization of the given string for the configured
 * preferred locales, optionally inserting the given arguments as defined by the
 * MessageFormat-encoded template.
 *
 * The messageInEnglish argument should always be a string literal or
 * concatenation expression (using +) of string literals. This enables the
 * localization tools to correctly extract the message for inclusion in the
 * message bundle.
 *
 * By convention, placeholders referring to values in the args object use
 * ALL_CAPS names to clearly distinguish them from actual content in the message
 * to be translated.
 *
 * Besides the default formatters provided by {@link
 * https://messageformat.github.io/ | messageformat.js}, a number of additional
 * formatters are provided by the Fonto platform:
 *
 * "fonto_date": Format a date in the format preferred by fonto, but still
 * adhering to the locale settings. Optionally accepts a 'short' variation which
 * only shows the day and month. Example use:
 *
 * ```
 * t('{DATE, fonto_date, short}', {
 *     DATE: new Date(0)
 * })`
 * // outputs `January 1`
 * ```
 *
 * "fonto_upper_case_first_letter": Upper-case the first letter of a string.
 *
 * The message will be translated to the first locale in the 'preferred-locales'
 * configuration option that has a translation. If there's no translation the
 * message in english will be returned.
 *
 * The `preferredLocales` option can be used to override the configuration. If
 * set, the given locales will be tried before falling back to the configured
 * ones. This is intended to be used only for labels used in the content view
 * that can be considered part of the content, such as generated numbering and
 * reference text. If authors write documents in a language that is different
 * from the one in which the user interface is localized, such labels should use
 * the language of the document rather than that of the UI.
 *
 * Keep in mind that mixing multiple languages in the same UI can be confusing.
 * As a rule of thumb, only use this for labels that would also be part of the
 * output generated for the document, and only if using a different language
 * there would help the authors in understanding the content.
 *
 * @example
 * ```
 * // Localize a simple label
 * t('Table')
 *
 * // Use variables to insert values in a localized message
 * t('Number {INDEX}', {INDEX: 1})
 *
 * // Use formatting functions to format such values
 * t('Today it is {DATE, fonto_date, short}', { DATE: new Date(0) })');
 * t('{LABEL, fonto_upper_case_first_letter}', { LABEL: 'paragraph' })');
 *
 * // Use other MessageFormat operators for cases such as pluralization
 * t('{COUNT, plural, =0 {There are no results.} one {There is one result.} other {There are # results.}}', {COUNT: 10})
 *
 * // Override the preferred locales for a label used as part of the content
 * t('Table', undefined, { preferredLocales: ['nl'] })
 * ```
 *
 * @fontosdk importable
 *
 * @param messageInEnglish - The message to translate and format
 * @param args             - The values of any variables used in the message. Can be referenced with {MY_VARIABLE}.
 * @param options          - Options controlling localization
 */
export default function t(messageInEnglish: string, args?: {
    /**
     * @fontosdk
     */
    [key: string]: unknown;
}, options?: LocalizationOptions): string;
