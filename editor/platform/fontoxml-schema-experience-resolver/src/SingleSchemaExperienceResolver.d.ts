import type { FontoDocumentNode } from 'fontoxml-dom-utils/src/types';
import type { DefinedSchemaExperience } from 'fontoxml-modular-schema-experience/src/types';
/**
 * @remarks
 * Implements a SchemaExperienceResolver that always returns a single schema
 * experience.
 *
 * The schemaExperience argument should be the return value of a call to {@link
 * SxManager#defineSchemaExperience}.
 *
 * @see {@link sxManager}
 *
 * @fontosdk importable
 */
declare class SingleSchemaExperienceResolver {
    /**
     * @fontosdk
     */
    constructor(schemaExperience: DefinedSchemaExperience);
}
export default SingleSchemaExperienceResolver;
