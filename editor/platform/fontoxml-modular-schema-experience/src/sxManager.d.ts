import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { DefinedSchemaExperience } from './types';
/**
 * @remarks
 * The SxModule object is used to accumulate schema experience configuration. This
 * object should be passed around to configuration functions.
 *
 * You should not create SxModule instances yourself. The only exception is when
 * using the {@link AsyncSchemaLocationToSchemaExperienceResolver}, in which case
 * you can use the `addSchemaExperienceModule` method on its registration API to
 * create a new instance.
 *
 * @fontosdk
 */
export declare class SxModule {
    private constructor();
    /**
     * @remarks
     * Mark the module as an addon. Addons and their dependencies will automatically be
     * included in every schema experience that is created.
     *
     * @fontosdk
     */
    markAsAddon(): void;
}
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link sxManager} instance
 * directly.
 *
 * The SxManager records configuration modules to be used in the creation of
 * SchemaExperience instances. A SchemaExperience uses a subset of the modules
 * configured in the entire application.
 *
 * A module is automatically created for every package using the dependencies
 * specified in that package's manifest. This module can be configured by creating
 * a configureSxModule.js file in the src root of the package.
 *
 * ```javascript
 * export default function configureSxModule(sxModule) {
 * 	// Configure sxModule, e.g., using fontoxml-families
 * }
 * ```
 *
 * @fontosdk
 */
declare class SxManager {
    private constructor();
    /**
     * @remarks
     * Defines a schema experience for lazy loading.
     *
     * @fontosdk
     */
    defineSchemaExperience(schemaDataPath: string, moduleNames: string[]): DefinedSchemaExperience;
}
/**
 * @remarks
 * Please see {@link SxManager | the class definition} for more information on
 * available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const sxManager: SxManager;
export default sxManager;
