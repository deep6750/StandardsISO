import type AsyncSchemaLocationToSchemaExperienceResolver from 'fontoxml-schema-experience-resolver/src/AsyncSchemaLocationToSchemaExperienceResolver';
import type SchemaLocationToSchemaExperienceResolver from 'fontoxml-schema-experience-resolver/src/SchemaLocationToSchemaExperienceResolver';
import type SingleSchemaExperienceResolver from 'fontoxml-schema-experience-resolver/src/SingleSchemaExperienceResolver';
import type { ConfigurationValueTypes } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link configurationManager} instance
 * directly.
 *
 * Provides a mechanism for asynchronously providing configuration and other
 * injectables to components that require them, without causing dependency ordering
 * issues.
 *
 * One configuration option is always defined: scope. This can be included by
 * including `const scope = configurationManager.get('scope');`. The value of this
 * configuration option is the value of the `scope` object in the URL.
 *
 * @fontosdk
 */
declare class ConfigurationManager {
    private constructor();
    /**
     * @remarks
     * Set a configuration value. Please see {@link ConfigurationValueTypes} for an overview of configuration values
     * that are accepted by Fonto's out-of-the-box and add-on features.
     *
     * @example
     * ```
     * configurationManager.set('paragraph-node-name-for-pasting', 'p');
     *
     * ```
     * @example
     * ```
     * configurationManager.set('review-configuration', {});
     *
     * ```
     * @example
     * ```
     * configurationManager.set('preferred-locales ', new Promise((resolve, reject) => { resolve(['en-GB', 'nl-NL']); });
     *
     * ```
     *
     * @fontosdk
     *
     * @param key            - The key to set the value for
     * @param promiseOrValue - The value of the configuration key
     */
    set<Key extends keyof ConfigurationValueTypes>(key: Key, promiseOrValue: ConfigurationValueTypes[Key] | Promise<ConfigurationValueTypes[Key]>): void;
    /**
     * @remarks
     * Set a custom configuration value.
     *
     * @example
     * ```
     * configurationManager.set('some-custom-property', 'some-value');
     * ```
     *
     * @fontosdk
     *
     * @param key            - The key to set the value for
     * @param promiseOrValue - The value of the configuration key
     */
    set<Key extends string>(key: Key extends keyof ConfigurationValueTypes ? never : Key, promiseOrValue: unknown | Promise<unknown>): void;
    /**
     * @remarks
     * Set the default value for a configuration value.
     *
     * The default value is used if no value is specified for the same key in
     * `config/configuration.ts`. If a package attempts to get a configuration value
     * without a default value set, an error will be thrown.
     *
     * This should only be called in the `setDefaultConfiguration.ts` for the package
     * defining the configuration value.
     *
     * @example
     * ```
     * configurationManager.setDefault('cms-browser-upload-mime-types-to-accept', 'image/*');
     *
     * ```
     *
     * @fontosdk
     *
     * @param key            - The key to set the default for
     * @param promiseOrValue - The value of the configuration key
     */
    setDefault<Key extends keyof ConfigurationValueTypes>(key: Key, promiseOrValue: ConfigurationValueTypes[Key] | Promise<ConfigurationValueTypes[Key]>): void;
    /**
     * Set the default value for a configuration value.
     *
     * @example
     * ```
     * configurationManager.setDefault('some-custom-property', 'some-value');
     *
     * ```
     *
     * @fontosdk
     *
     * @param key            - The key to set the default for
     * @param promiseOrValue - The value of the configuration key
     */
    setDefault<Key extends string>(key: Key extends keyof ConfigurationValueTypes ? never : Key, promiseOrValue: unknown | Promise<unknown>): void;
    /**
     * @remarks
     * Retrieve a configuration value that has been set.
     *
     * This should generally only be called after the configuration phase,
     * although it is possible to obtain a value earlier if you are sure it has
     * been set and any Promise for it has resolved. The only configuration
     * value for which this is always the case is `scope`.
     *
     * @fontosdk
     *
     * @param key - The key of the value to retrieve
     *
     * @returns The value stored under the key
     */
    get<Value extends ConfigurationValueTypes[Key], Key extends keyof ConfigurationValueTypes>(key: Key): Value;
    /**
     * @remarks
     * Retrieve a configuration value that has been set.
     *
     * @fontosdk
     *
     * @param key - The key of the value to retrieve
     *
     * @returns The value stored under the key
     */
    get<Value extends unknown, Key extends string = string>(key: Key extends keyof ConfigurationValueTypes ? never : Key): Value;
}
/**
 * @remarks
 * Please see {@link ConfigurationManager | the class definition} for more
 * information on available methods and properties.
 *
 * Provides a mechanism for asynchronously providing configuration and other
 * injectables to components that require them, without causing dependency ordering
 * issues.
 *
 * One configuration option is always defined: scope. This can be included by
 * including `const scope = configurationManager.get('scope');`. The value of this
 * configuration option is the value of the `scope` object in the URL.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const configurationManager: ConfigurationManager;
export default configurationManager;
