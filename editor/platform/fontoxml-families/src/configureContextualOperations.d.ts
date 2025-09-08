import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { ContextualOperation, ContextualOperationMenuGroup, ContextualOperationMenuItemWithDrop, ContextualOperationSetByName } from 'fontoxml-operations/src/types';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkPriority } from './types';
/**
 * @remarks
 * Configure the contextual operations for a given selector.
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule             - The sxModule to use for configuring the elements.
 * @param selector             - The selector for elements on which to apply the configuration.
 * @param contextualOperations - The contextual operations for the selector, see the linked type docs
 *                               for details on the different properties for each type (of object) you
 *                               can use.
 * @param priority             -
 */
export default function configureContextualOperations(sxModule: SxModule, selector: XPathTest | XQExpression, contextualOperations: (ContextualOperation | ContextualOperationMenuGroup | ContextualOperationMenuItemWithDrop)[] | ContextualOperationSetByName, priority?: CvkPriority): void;
