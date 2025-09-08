import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { Operation } from 'fontoxml-operations/src/types';
import type AsyncSchemaLocationToSchemaExperienceResolver from '../AsyncSchemaLocationToSchemaExperienceResolver';
/**
 * @remarks
 * An API object to register schema experiences with for the asynchronous schema
 * experience resolver.
 *
 * @fontosdk
 */
export default class AsyncSchemaLocationToSchemaExperienceResolverRegistrationApi {
    private constructor();
    /**
     * @remarks
     * Add {@link Operation}s which then become globally available.
     *
     * ```javascript
     * registrationApi.addOperations({
     * 	exampleOperation: {
     * 		label: "t__Example operation",
     * 		steps: [
     * 			{
     * 				type: "operations/do-nothing"
     * 			}
     * 		]
     * 	}
     * });
     * ```
     *
     * @fontosdk
     *
     * @param operationsByName - The {@link Operation}s to add, keyed by name.
     */
    addOperations(operationsByName: {
        /**
         * @fontosdk
         */
        [key: string]: Operation;
    }): void;
    /**
     * @remarks
     * Add a schema experience module which can then be used to add schema experience
     * configuration.
     *
     * Example: Add a new schema experience module which extends preexisting modules.
     *
     * ```javascript
     * registrationApi.addSchemaExperienceModule('new-sx-module', ['base-sx-module', 'metadata-sx-module']);
     * ```
     *
     * @fontosdk
     *
     * @param moduleName   - The name for the new module.
     * @param dependencies - The names of all schema experience modules to be extended by the new module,
     *                       and/or to depend upon.
     *
     * @returns The new schema experience module.
     */
    addSchemaExperienceModule(moduleName: string, dependencies: string[]): SxModule;
    /**
     * @remarks
     * Define and register a schema experience for a given schema and matching schema
     * location(s).
     *
     * Example: Define and register a schema experience using a new schema experience
     * module which is bundled together with others in a schema experience (shell).
     *
     * ```javascript
     * registrationApi.addSchemaExperienceModule('new-sx-module', ['base-sx-module', 'metadata-sx-module']);
     * registrationApi.addSchemaExperienceModule('recipe-sx-shell', ['new-sx-module', 'base-sx-module', 'metadata-sx-module']);
     * registrationApi.defineAndRegisterSchemaExperience(
     * 	'assets/schemas/recipe-sx-shell.json',
     * 	['urn:fontoxml:training:delicious:recipe.xsd']
     * 	['recipe-sx-shell']
     * );
     * ```
     *
     * Example: Define and register a schema experience, combining a preexisting schema
     * experience (shell) with a new schema experience module.
     *
     * ```javascript
     * registrationApi.addSchemaExperienceModule('new-sx-module', ['base-sx-module', 'metadata-sx-module']);
     * registrationApi.defineAndRegisterSchemaExperience(
     * 	'assets/schemas/preexisting-sx-shell.json',
     * 	['urn:fontoxml:example:preexisting.xsd']
     * 	['preexisting-sx-shell', 'new-sx-module']
     * );
     * ```
     *
     * @fontosdk
     *
     * @param schemaDataPath  - Path to the compiled schema for which the schema experience is defined,
     *                          usually in the form of 'assets/schemas/example-sx-shell.json'.
     * @param schemaLocations - Schema locations on which to apply the schema experience. See {@link
     *                          SchemaLocationToSchemaExperienceResolver} for information on how documents
     *                          are matched against schema locations.
     * @param moduleNames     - Names of modules on which to depend, usually a schema experience (shell)
     *                          and/or schema experience modules.
     */
    defineAndRegisterSchemaExperience(schemaDataPath: string, schemaLocations: string[], moduleNames: string[]): void;
}
