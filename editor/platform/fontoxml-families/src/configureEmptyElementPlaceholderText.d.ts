import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkPriority } from './types';
/**
 * @remarks
 * The configureEmptyElementPlaceholderText configuration function can be used
 * to set the empty element placeholder text for a node matching a specific
 * selector.
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule                    - The sxModule to use for configuring the elements.
 * @param selector                    - The selector for elements on which to apply the configuration.
 * @param emptyElementPlaceholderText - The text to show if the element is empty, or null to disable the placeholder.
 * @param priority                    -
 */
export default function configureEmptyElementPlaceholderText(sxModule: SxModule, selector: XPathTest | XQExpression, emptyElementPlaceholderText: string | null, priority?: CvkPriority): void;
