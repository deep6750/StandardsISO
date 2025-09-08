import type { MutationHookConfig } from './types';
/**
 * @remarks
 * Adds a mutation hook, which provides a way to react to changes in loaded
 * documents independent of the operation making those changes. See the guide
 * {@link fonto-documentation/docs/customize/mutation-hooks.xml | Create a mutation
 * hook} to get started, and check the concept page {@link
 * fonto-documentation/docs/configure/learn-more-about/mutation-hooks.xml |
 * Mutation Hooks} for more information and limitations.
 *
 * @fontosdk importable
 *
 * @param hookConfig - The object describing the mutation hook which is to be registered.
 */
export default function addMutationHook(hookConfig: MutationHookConfig): void;
