import type { AttributesEditorConfiguration } from 'fontoxml-attributes-editor/src/types';
import type { ContentQualityConfiguration } from 'fontoxml-content-quality/src/types';
import type { DocumentHistoryConfiguration, DocumentHistoryScope } from 'fontoxml-document-history/src/types';
import type { StatusbarConfiguration } from 'fontoxml-editor/src/types';
import type { ReviewConfiguration } from 'fontoxml-feedback/src/types';
import type { FindAndReplaceConfiguration } from 'fontoxml-find-and-replace/src/types';
import type { OperationName } from 'fontoxml-operations/src/types';
import type { RemoteDocumentId } from 'fontoxml-remote-documents/src/types';
import type AsyncSchemaLocationToSchemaExperienceResolver from 'fontoxml-schema-experience-resolver/src/AsyncSchemaLocationToSchemaExperienceResolver';
import type SchemaLocationToSchemaExperienceResolver from 'fontoxml-schema-experience-resolver/src/SchemaLocationToSchemaExperienceResolver';
import type SingleSchemaExperienceResolver from 'fontoxml-schema-experience-resolver/src/SingleSchemaExperienceResolver';
import type { XPathQuery, XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { SpellCheckerConfiguration } from 'fontoxml-spell-checker/src/types';
import type { StructureConfiguration } from 'fontoxml-structure/src/types';
import type { StructureViewConfiguration } from 'fontoxml-structure-view/src/types';
/**
 * @remarks
 * This type lists all configuration values that can be set using {@link
 * ConfigurationManager.set}.
 *
 * @fontosdk importable
 */
export declare type ConfigurationValueTypes = {
    /**
     * @remarks
     * A special key used to set the schema experience resolver for the
     * application.
     *
     * This is not a true configuration value, and can not be retrieved from
     * configurationManager.get. Applications should only call `set` for the
     * schema experience resolver from their `config/schemaExperienceResover`
     * module. Setting this value using a Promise is not supported.
     *
     * @fontosdk
     */
    'schema-experience-resolver': AsyncSchemaLocationToSchemaExperienceResolver | SchemaLocationToSchemaExperienceResolver | SingleSchemaExperienceResolver;
    /**
     * @remarks
     * Contains the value of the Scope object as passed in the URL. See {@link
     * fonto-documentation/docs/integrate/learn-more-about/initialization-parameters.xml
     * | The documentation on CMS Concepts} for more information on how the scope
     * parameter can be used.
     *
     * The scope object can be imported from anywhere by referring to
     * `configurationManager.get('scope')`, for example:
     *
     * ```javascript
     * import configurationManager from 'fontoxml-configuration/src/configurationManager';
     *
     * const scope = configurationManager.get('scope');
     *
     * // Your code goes here
     * ```
     *
     * @fontosdk
     */
    scope: {
        /**
         * @fontosdk
         */
        [prop: string]: unknown;
    };
    /**
     * @remarks
     * Determines the initial visibility of comments provided by the fontoxml-annotations add-on.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'annotations-is-initially-visible': boolean;
    /**
     * @remarks
     * The configuration of the attributes editor. This variable has no default.
     *
     * This variable can be set to an object keyed with an xpath test.
     *
     * See {@link fonto-documentation/docs/add-ons/fontoxml-attributes-editor.xml} for more information on how to configure
     * this variable.
     *
     * @fontosdk
     */
    'attributes-editor-configuration': AttributesEditorConfiguration;
    /**
     * @remarks
     * The configured list of languages used by the attributes editor when an
     * attribute's options are set to 'languages.json'.
     *
     * Defaults to a placeholder list containing only English and Dutch.
     *
     * @fontosdk
     */
    languages: {
        /**
         * @fontosdk
         */
        value: string;
        /**
         * @fontosdk
         */
        label: string;
    }[];
    /**
     * @remarks
     * Configure whether the first word of each sentence is automatically capitalized.
     *
     * This feature triggers when a user types a space after the first word of a
     * sentence. In case the first word does not start with a capital letter, the first
     * letter of the first word is capitalized. In other cases this behavior is not
     * triggered.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'enable-auto-capitalize-sentences': boolean;
    /**
     * @remarks
     * The node name of the element that will be created for paragraphs in pasted
     * plain-text content.
     *
     * Defaults to `null`, but set to `p` by default if you use the {@link
     * add-on/fontoxml-dita} addon. May be set by schema-specific add-ons. This value
     * is not used if the application registers a {@link PasteImportStreamManager |
     * custom paste import stream}.
     *
     * @example
     * ```
     * configurationManager.set('paragraph-node-name-for-pasting', 'p');
     *
     * ```
     *
     * @fontosdk
     */
    'paragraph-node-name-for-pasting': string | null;
    /**
     * @remarks
     * The operation name to execute when pasting an image.
     *
     * When pasting, the state of this operation is first checked with a fake image ID.
     * If this operation is enabled, the image is uploaded to the CMS using the POST
     * /asset endpoint, and the operation is then executed.
     *
     * In both cases the ID of the image (or its fake replacement) is passed as the
     * `selectedImageId` step data property. This is the same property used by the
     * fontoxml-image-browser modal.
     *
     * Defaults to null, which disables pasting images.
     *
     * Read more on how this feature works and how to configure it in the "Configure
     * pasting an image from the clipboard" how-to guide.
     *
     * @example
     * ```
     * // Note: this operation is not defined by the platform, but by your application, read more in the how-to guide.
     * configurationManager.set('paste-image-from-clipboard-operation-name', 'insert-pasted-image-as-dita-figure');
     *
     * ```
     *
     * @fontosdk
     */
    'paste-image-from-clipboard-operation-name': string | null;
    /**
     * @remarks
     * Set the mime type to accept when uploading images in the browse modal.
     *
     * This is set to `image/*` by default. This can be set to for example `image/png`
     * to only allow Portable Network Graphics to be uploaded or 'image/gif' to
     * disallow anything but images in the Graphics Interchange Format.
     *
     * @fontosdk
     */
    'cms-browser-upload-mime-types-to-accept': string;
    /**
     * @remarks
     * Set the max file size in bytes to accept when uploading images in the browse
     * modal.
     *
     * @fontosdk
     */
    'cms-browser-upload-max-file-size-in-bytes': number;
    /**
     * @remarks
     * Set to an object containing the configuration properties for Content Quality.
     * This extends the default configuration.
     *
     * You can set this configuration using the configurationManager
     * `configurationManager.set('content-quality-configuration', {});`.
     *
     * @fontosdk
     */
    'content-quality-configuration': ContentQualityConfiguration;
    /**
     * @remarks
     * Configure whether to enable Content Quality.
     *
     * This configuration value can be used by applications that conditionally need to
     * use Content Quality only for certain sessions. If disabled, the content quality
     * controls (in the toolbar) and the navigator will be hidden and Content Quality
     * can't be turned on for that specific session. If Content Quality is never used,
     * it’s better to simply remove the fontoxml-content-quality add-on from the
     * application.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'enable-content-quality': boolean;
    /**
     * @remarks
     * Sets the selector used to determine whether a topicref is part of the
     * hierarchy.
     *
     * This is only evaluated on elements that inherit from the map/topicref
     * DITA class. If the selector does not match, built-in operations that
     * modify DITA maps do not treat the element or its descendants as part of
     * the hierarchy.
     *
     * You should make sure that this selector matches the behavior of the
     * `hierarchyChildNodesQuery` values configured for your application. A
     * topicref should be ignored by both the query and this selector for the
     * operations to work as expected.
     *
     * Defaults to null to include all topicref elements (and specializations).
     *
     * @fontosdk
     */
    'map-manager-topicref-selector': XPathTest | XQExpression | null;
    /**
     * @remarks
     * Set this to {@link DocumentHistoryConfiguration | an object} containing
     * configuration properties for Document History.
     *
     * @fontosdk
     */
    'document-history-configuration': DocumentHistoryConfiguration;
    /**
     * @remarks
     * Whether to automatically load documents referenced by the
     * `hierarchyContentQuery` configured for any current source node in the
     * hierarchy.
     *
     * Documents referenced by the `hierarchyChildNodesQuery` are always
     * loaded automatically. By default, the same applies to documents
     * referenced by the `hierarchyContentQuery`. Setting this to `false` delays
     * loading those documents until a corresponding sheet frame is scrolled
     * into view in the editor.
     *
     * @fontosdk
     */
    'automatically-load-hierarchy-content': boolean;
    /**
     * @remarks
     * Set to a registered React component's name to override the content of the page
     * that appears when Fonto encounters an unrecoverable error. The component name
     * must be registered using {@link UiManager#registerReactComponent}.
     *
     * Defaults to `DefaultErrorRouteContent` for the built-in version.
     *
     * @example
     * ```
     * configurationManager.set('error-route-content-component-name', 'MyErrorPageContent');
     *
     * ```
     *
     * @fontosdk
     */
    'error-route-content-component-name': string;
    /**
     * @remarks
     * This setting is intended for editors that are embedded in an iframe or have
     * limited screen estate for other reasons. This embedded mode will optimize
     * fonto's UI for this scenario.
     *
     * Follow the instruction under 'Recommendation' section below for an even easier
     * way to get embedded mode for your editor.
     *
     * Setting `use-embedded-mode` to `true` currently has the following effects:
     *
     * 1. the content view is stretched to take up all available width, instead of
     *    being a fixed width; sidebars are opened on top of the content view,
     *    resulting in a horizontal scrollbar for the content view.
     *
     * Note: this also means that using operations that change the document width, do
     * nothing when embedded mode is true, this affects the
     * "set-document-content-width-to" set of operations and the
     * "wide-canvas-content-view-to" operations.
     *
     * The zoom operations do still work, they only change the text size when embedded
     * mode is true. The "zoom-content-view-to" are preferred over the
     * "set-document-content-width-to" (and "set-content-view-text-size-to") operations
     * anyway.
     *
     * 2. the statusbar is automatically hidden from view, after the editor is
     *    focused/hovered for the first time. The statusbar is automatically revealed
     *    when hovering for a little bit near the bottom of the screen. It can be
     *    pinned by toggling the thumb-tack icon on the bottom left. Pinned means; it
     *    is no longer automatically hidden when hovering outside the statusbar.
     *
     * 3. the masthead is displayed as a single line with a single select to select a
     *    "tab", instead of the normal "two lines with tab buttons on the first line".
     *    Note: the masthead is only changed if you are using {@link FxEditorMasthead}
     *    within the masthead component you have registered. If so, you don't have to
     *    change this masthead component in any way.
     *
     * Also, make sure you have not set the {@link
     * ConfigurationValueTypes."theme-name"} configuration variable to `fontoBlue`
     * explicitly if you set this to true. The intention is for theme-name to be
     * `neutral` when set `use-embedded-mode` to true. However, config variables cannot
     * depend on each other for their value, so you have to manually set `theme-name`
     * to `neutral` if you set `use-embedded-mode` to true. Or just use the scope as
     * recommended below:
     *
     * # Recommendation
     *
     * Alternatively, you don't have to set this configuration variable to use the
     * embedded mode. You can also set `useEmbeddedMode` to true in the `scope`. (Or
     * let the CMS set this for you.) Using the scope will set the config variable
     * `use-embedded-mode` to `true` and `theme-name` to `neutral` automatically, but
     * only if you have not set these configuration variables yourself.
     *
     * @fontosdk
     */
    'use-embedded-mode': boolean;
    /**
     * @remarks
     * This configuration value can be set to an object to control the visualization
     * and behaviour of the statusbar.
     *
     * Defaults to
     *
     * ```
     * {embeddedModeInitialVisualization: 'displayed-and-unpinned'}
     * ```
     *
     * @example
     * ```
     * configurationManager.set('statusbar-configuration', {embeddedModeInitialVisualization: 'displayed-and-unpinned'});
     *
     * ```
     *
     * @fontosdk
     */
    'statusbar-configuration': StatusbarConfiguration;
    /**
     * @remarks
     * Set to the `id` of an {@link SidebarTabConfig} registered {@link
     * registerEditorSidebarTab} to have that tab be opened initially when the editor
     * is loaded.
     *
     * Defaults to `null` to not open any tab by default.
     *
     * @example
     * ```
     * configurationManager.set('initial-editor-sidebar-tab-id', 'properties');
     *
     * ```
     *
     * @fontosdk
     */
    'initial-editor-sidebar-tab-id': string | null;
    /**
     * @remarks
     * Set the color theme used in the UI throughout the whole editor.
     *
     * Can be one of the following values:
     *
     * - `neutral`, colors chosen to embed Fonto in existing pages
     * - `fontoBlue`, colors chosen to match Fonto's blue branding
     *
     * Defaults to `neutral`.
     *
     * @example
     * ```
     * configurationManager.set('theme-name', 'fontoBlue');
     *
     * ```
     *
     * @fontosdk
     */
    'theme-name': 'fontoBlue' | 'neutral';
    /**
     * @remarks
     * Determines the initial visibility of comments provided by the fontoxml-feedback add-on.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'feedback-is-initially-visible': boolean;
    /**
     * @remarks
     * Determine the interval in milliseconds at which Fonto requests review state
     * updates from the CMS.
     *
     * Defaults to 7 seconds.
     *
     * @example
     * ```
     * configurationManager.set('remote-review-state-update-interval-ms', 15000);
     *
     * ```
     *
     * @fontosdk
     */
    'remote-review-state-update-interval-ms': number;
    /**
     * @remarks
     * Set to the `id` of an {@link SidebarTabConfig} registered {@link
     * registerEditorSidebarTab} for Fonto Review product to have that tab be opened
     * initially when the review module is loaded.
     *
     * Defaults to `null` to not open any tab by default.
     *
     * @example
     * ```
     * configurationManager.set('initial-review-sidebar-tab-id', 'search');
     *
     * ```
     *
     * @fontosdk
     */
    'initial-review-sidebar-tab-id': string | null;
    /**
     * @remarks
     * Set to an object containing the configuration properties for Review. This
     * extends the default configuration.
     *
     * You can set this configuration using the configurationManager
     * `configurationManager.set('review-configuration', {});`.
     *
     * @fontosdk
     */
    'review-configuration': ReviewConfiguration;
    /**
     * @remarks
     * This variable configures the behaviour of the Find and Replace add-on, and
     * whether or not it will use a server- side component. The value of this
     * configuration must be set to an object in the shape of {@link
     * FindAndReplaceConfiguration}.
     *
     * Setting this configuration is optional. When not set, all the defaults described
     * in {@link FindAndReplaceConfiguration} are used.
     *
     * @fontosdk
     */
    'find-and-replace-configuration': FindAndReplaceConfiguration;
    /**
     * @remarks
     * An array of operation names that can be invoked from outside Fonto using the
     * iframe communication API.
     *
     * Operations that are not listed here can not be executed from outside Fonto.
     *
     * Defaults to an empty list.
     *
     * @example
     * ```
     * configurationManager.set('iframe-communication-operations-whitelist', [
     *     'save-and-release-all-locks-and-send-close-signal-to-iframe'
     * ]);
     *
     * ```
     *
     * @fontosdk
     */
    'iframe-communication-operations-whitelist': string[];
    /**
     * @remarks
     * Set the locales used to lookup localized messages.
     *
     * The value is an array of IETF language tags, in order of decreasing preference.
     * If a message is not available in a preferred locale, it will fall back to a
     * locale later in the array.
     *
     * It is recommended to always include the `en` language tag as the last entry in
     * the array. This way, when new messages are added in future releases of the
     * platform for which no localization has been created yet, the application will
     * fall back to the built-in English localization for these messages rather than
     * causing an error.
     *
     * Defaults to `['en-GB', 'en']`
     *
     * @example
     * ```
     * configurationManager.set('preferred-locales', ['de-DE', 'tr-TR', 'en-GB', 'en']);
     *
     * ```
     *
     * @fontosdk
     */
    'preferred-locales': string[];
    /**
     * Which locales to load from the assets folder of the Fonto build in the CMS.
     *
     * @remarks
     * Note that locales which are in `src/` are included in the Editor build, and locales located
     * in `src/asserts/localization/` are loaded from the assets folder at run time. If a locale is
     * already in `src/`, it will not be loaded from the assets folder.
     *
     * Files for the locales configured in `remote-loaded-locales` are loaded from the following
     * structure:
     * ```
     * assets/localization/messages.{locale}.json
     * ```
     *
     * Make sure all locales used in the application, and which should be loaded from
     * `assets/localization/`, are added in this configuration value. If a locale is not used by the
     * `preferred-languages` configuration variable and is also not used by the
     * {@link LocalizationOptions.preferredLocales | preferredLocales} option of the
     * {@link t | t function}, the locale should probably not be included in the
     * `remote-loaded-locales` configuration value as that adds additional startup time due to
     * loading unused locales.
     *
     * @fontosdk
     */
    'remote-loaded-locales': string[];
    /**
     * @remarks
     * Set the initialization configuration parameters for Wiris MathType, as
     * documented at {@link
     * https://docs.wiris.com/en/mathtype/mathtype_web/sdk-api/parameters}.
     *
     * @fontosdk
     */
    'wiris-mathtype-initialization-parameters': {
        /**
         * @fontosdk
         */
        language: string;
    };
    /**
     * @remarks
     * Set the URL of the Wiris MathType script to use. If you have a license through Fonto
     * please contact our support desk for the URL.
     *
     * See the Wiris documentation for
     * more information: {@link https://docs.wiris.com/en/mathtype/mathtype_web/hosting}
     *
     * Note that this value must be the URL without the protocol.
     *
     * @fontosdk
     */
    'wiris-mathtype-script-url': string;
    /**
     * @remarks
     * Determine whether the remote document state widget is shown on documents for
     * which the lock is acquired.
     *
     * Some editors (e.g., those that do not use locking) may load all documents with
     * the lock set to aqcuired, and do not want authors to control this. Setting this
     * to true will prevent the lock icon from being shown on all sheet frames for
     * those documents.
     *
     * Defaults to `false`.
     *
     * @example
     * ```
     * configurationManager.set('remote-document-state-hide-widget-when-acquired', true);
     *
     * ```
     *
     * @fontosdk
     */
    'remote-document-state-hide-widget-when-acquired': boolean;
    /**
     * @remarks
     * Determine whether and which remote document state icons are shown in the
     * Outline.
     *
     * Accepts either a boolean or an object.
     *
     * Set to `false` to hide all the remote document state icons in the Outline.
     *
     * Set to an object to explicitly decide whether to show the lock-acquired
     * or lock-unavailable state icons in the Outline. All other state icons are
     * shown in the Outline by default.
     *
     * Defaults to:
     * ```
     * {
     * 	isLockAcquired: false
     * }
     * ```
     *
     * @example
     * ```
     * configurationManager.set('remote-document-state-show-in-structure-view', {
     * 	isLockAcquired: false,
     * });
     * ```
     *
     * @fontosdk
     */
    'remote-document-state-show-in-structure-view': boolean | {
        /**
         * @fontosdk
         */
        isLockAcquired: boolean;
        /**
         * @fontosdk
         */
        isLockUnavailable?: boolean;
    } | {
        /**
         * @fontosdk
         */
        isLockAcquired?: boolean;
        /**
         * @fontosdk
         */
        isLockUnavailable: boolean;
    };
    /**
     * @remarks
     * Determine the interval in milliseconds at which Fonto requests document state
     * updates from the CMS.
     *
     * Set to `-1` to disable requests to the document/state endpoint completely. This
     * could be useful if your CMS does not yet implement this endpoint. However, doing
     * so will only notify users of changes in lock status and remote document updates
     * when a save or lock request fails as a result of that change. We therefore
     * recommend to implement this endpoint whenever possible.
     *
     * Defaults to 7 seconds.
     *
     * @example
     * ```
     * configurationManager.set('remote-document-state-update-interval-ms', 15000);
     *
     * ```
     *
     * @fontosdk
     */
    'remote-document-state-update-interval-ms': number;
    /**
     * @remarks
     * This configuration value can be set to an object to control the behavior of the
     * spell checker add-on.
     *
     * Defaults to US English, and the xml:lang attribute.
     *
     * @fontosdk
     */
    'spell-checker-configuration': SpellCheckerConfiguration;
    /**
     * @remarks
     * Configure the outline component, which is shown in a sidebar if the {@link
     * fontoxml-structure-view} add-on is enabled and anywhere else where the
     * {@link Outline} component is used.
     *
     * @fontosdk
     */
    'structure-configuration': StructureConfiguration;
    /**
     * @remarks
     * Configure the structure-view add-on: the sidebar that holds the outline component
     *
     * @fontosdk
     */
    'structure-view-configuration': StructureViewConfiguration;
    /**
     * @remarks
     * Determines the initial visibility of changes tracked by the fontoxml-track-changes add-on.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'track-changes-is-initially-visible': boolean;
    /**
     * @remarks
     * Controls whether change tracking is enabled when Fonto loads. Change tracking
     * will automatically be switched on if a loaded document contains existing change
     * markings.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'track-changes-is-enabled-on-startup': boolean;
    /**
     * @remarks
     * Controls whether the accept and reject change actions are enabled.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'enable-accept-and-reject-changes': boolean;
    /**
     * @remarks
     * Set to an array of objects to determine the identifying attributes for which a
     * GUID will be generated automatically.
     *
     * Each object should have the following properties:
     *
     * - `localName`, determines together with `namespaceURI` the name of the attribute
     *   used to store the generated ID.
     *
     * - `namespaceURI`, determines together with `localName` the name of the attribute
     *   used to store the generated ID. Make sure you have registered this URI with
     *   {@link NamespaceManager#addNamespace}. This may be set to null if your
     *   attribute is in the null namespace (aka has no prefix).
     *
     * - `selector`, the {@link XPathTest} that determines which elements receive the
     *   attribute. The ID attribute will only be set on elements that allow it per
     *   schema; the selector `self::element()` can safely be used to express "any
     *   element allowing the given ID attribute".
     *
     * - `strategy`, determines when IDs are generated.
     *
     * The `strategy` property can be set to either 'always-regenerate' (the
     * default) or 'unique-for-document':
     *
     * - `always-regenerate` will regenerate an id if it was used before in the
     *   same document and make sure it is unique per document.  Furthermore, if
     *   an element is pasted at another place in the same document, in an other
     *   document, or in an other browser tab, its id attribute will also be
     *   regenerated. Also, ids will never be re-used.
     *
     * - `unique-for-document` will only regenerate an id if it is already
     *   present in the same document. It will allow copying and pasting an
     *   element from one document to another while retaining their ids.
     *
     * Note that references to ids will be ignored while regenerating them. Use the
     * {@link registerPastedNodesFilter} to redistribute ids manually if you expect to
     * copy-paste pairs of elements and you want to keep references intact.
     *
     * This defaults to an empty array which causes no identifiers to be generated.
     *
     * @example
     * ```
     * configurationManager.set('unique-id-configurations', [
     *  {
     *      localName: 'id',
     *      namespaceURI: null,
     *      selector: 'self::section',
     *      strategy: 'unique-for-document'
     *  }
     * ]);
     *
     * For multiple selectors we recommend using an array of configurations to improve performance.
     * ```
     * @example
     * ```
     * configurationManager.set('unique-id-configurations', [
     *  {
     *      localName: 'id',
     *      namespaceURI: null,
     *      selector: 'self::section',
     *      strategy: 'unique-for-document'
     *  },
     *  {
     *      localName: 'id',
     *      namespaceURI: null,
     *      selector: 'self::table',
     *      strategy: 'unique-for-document'
     *  },
     *  {
     *      localName: 'id',
     *      namespaceURI: null,
     *      selector: 'self::fig',
     *      strategy: 'unique-for-document'
     *  }
     * ]);
     *
     * We also recommend to only use unique-id-configurations for elements which require unique-ids, adding unique-id-configuration for elements
     * which might not need unique-ids will negatively affect the editor performance.
     *
     * ```
     *
     * @fontosdk
     */
    'unique-id-configurations': {
        /**
         * @fontosdk
         */
        localName: string;
        /**
         * @fontosdk
         */
        namespaceURI: string | null;
        /**
         * @fontosdk
         */
        selector: XPathTest | XQExpression;
        /**
         * @fontosdk
         */
        strategy?: 'always-regenerate' | 'unique-for-document';
    }[];
    /**
     * @remarks
     * Set to true to make the visualization state persistent over multiple sessions.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'persist-whitespace-visualization-state': boolean;
    /**
     * @remarks
     * Configure whether to show the label for tab that opens the XML source sidebar.
     * Defaults to false because XML source code is too technical for most Fonto users.
     *
     * @fontosdk
     */
    'show-xml-source-view-tab-label': boolean;
    /**
     * @remarks
     * Configure whether to show the XML Source Sidebar.
     *
     * This configuration value can be used by applications that conditionally need to
     * show the XML source sidebar only for certain sessions. If the XML source sidebar
     * is never used, it’s better to simply remove the fontoxml-xml-view add-on from
     * the application.
     *
     * Defaults to true.
     *
     * @fontosdk
     */
    'enable-xml-view': boolean;
    /**
     * @remarks
     * When set, unlocking a document via the {@link release-document-locks} operation will
     * be preceded by executing _this_ operation. Cancelling that operation, for example if it
     * includes a modal that the user may reject, will also cancel releasing document locks.
     *
     * Must be a valid operation name. Defaults to {@link do-nothing}.
     *
     * @fontosdk
     */
    'before-release-document-locks-operation-name': OperationName;
    /**
     * @remarks
     * Whether context menus should be enabled in the Fonto Review interface.
     *
     * Defaults to false.
     *
     * You can hide them again using the hideIn property with the value `context-menu-in-review`
     * on your contextual operations configuration.
     *
     * @fontosdk
     */
    'enable-context-menu-in-review': boolean;
    /**
     * @remarks
     * Whether the (readonly) attributes editor should be enabled in the Fonto Review interface.
     *
     * Defaults to false.
     *
     * Requires the fontoxml-attributes-editor add-on.
     *
     * @fontosdk
     */
    'enable-attributes-editor-in-review': boolean;
    /**
     * Controls whether the profile feature is enabled. If enabled, additional
     * profile data will be retrieved from the CMS and display names will get
     * an improved visualization.
     *
     * @remarks
     * Defaults to true.
     *
     * @fontosdk
     */
    'enable-profiles': boolean;
    /**
     * Whether to use the batch endpoint for loading documents instead of the
     * normal single-document one.
     *
     * Note that enabling batch document load disables the use of
     * `referrerDocumentId` for document loading.
     *
     * Defaults to `false`;
     *
     * @fontosdk
     */
    'enable-experiment/request-batching-document-load': boolean;
    /**
     * Whether to use the batch endpoint for saving documents instead of the
     * normal single-document one.
     *
     * Defaults to `false`;
     *
     * @fontosdk
     */
    'enable-experiment/request-batching-document-save': boolean;
};
