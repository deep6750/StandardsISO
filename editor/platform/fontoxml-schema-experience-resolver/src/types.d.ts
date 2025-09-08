import type AsyncSchemaLocationToSchemaExperienceResolverRegistrationApi from './api/AsyncSchemaLocationToSchemaExperienceResolverRegistrationApi';
/**
 * @fontosdk importable
 */
export type { default as AsyncSchemaLocationToSchemaExperienceResolverRegistrationApi } from './api/AsyncSchemaLocationToSchemaExperienceResolverRegistrationApi';
/**
 * @remarks
 * Asynchronous callback function in which schema experiences can be registered.
 *
 * @param registrationApi - An API object to register schema experiences with for the asynchronous
 *                          schema experience resolver.
 *
 * @fontosdk importable
 */
export declare type AsyncSchemaLocationToSchemaExperienceResolverCallback = (registrationApi: AsyncSchemaLocationToSchemaExperienceResolverRegistrationApi) => Promise<void>;
