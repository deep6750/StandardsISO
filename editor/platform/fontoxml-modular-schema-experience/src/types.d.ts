/**
 * @fontosdk importable
 */
export type { SxModule } from './sxManager';
/**
 * @remarks
 * A schema experience definition as returned by {@link sxManager}'s
 * `defineSchemaExperience` method. The associated schema will be loaded as soon
 * as it is required by a loaded document.
 *
 * This should only be passed to the application's schema experience resolver.
 *
 * @fontosdk importable
 *
 * @see {@link AsyncSchemaLocationToSchemaExperienceResolver}
 * @see {@link SchemaLocationToSchemaExperienceResolver}
 * @see {@link SingleSchemaExperienceResolver}
 */
export declare type DefinedSchemaExperience = {
    /**
     * @remarks
     * DefinedSchemaExperience instances should only be created using
     * {@link SxManager.defineSchemaExperience}. This property exists to
     * enforce that. Do not use this in any other way.
     *
     * @fontosdk
     */
    readonly __brand: unique symbol;
};
