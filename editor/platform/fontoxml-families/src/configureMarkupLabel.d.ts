import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkPriority } from './types';
/**
 * @remarks
 * Configure the markup label for a given node. The markuplabel is used to refer to
 * this node in the user interface.
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param priority    -
 */
export default function configureMarkupLabel(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: string, priority?: CvkPriority): void;
