import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { ConfigureAsStructureViewItemOptions } from './configureStructureViewItemProperties';
/**
 * Configure an element to appear in the outline.
 *
 * @remarks
 * This should be used to provide the primary configuration for each element
 * that should appear in the outline. You can use the
 * {@link configureStructureViewItemProperties} API to override parts of this
 * configuration, similar to how this works for families and
 * {@link configureProperties} for the content view configuration.
 *
 * Please refer to {@link fonto-documentation/docs/configure/outline-panel.xml}
 * for a detailed guide and examples showing how to use this API.
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule - The sxModule to use for configuring the elements.
 * @param selector - The selector for elements on which to apply the configuration.
 * @param options  - The configuration options.
 */
export default function configureAsStructureViewItem(sxModule: SxModule, selector: XPathTest | XQExpression, options?: ConfigureAsStructureViewItemOptions): void;
