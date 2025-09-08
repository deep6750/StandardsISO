import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * Use this family for titles on all levels.
 *
 * This is a subclass of the frame family from which the background and border have
 * been removed. Because of their larger type and block layout, it is clear where
 * titles start and end, making other visual indications unnecessary.
 *
 * Four levels of titles are available: collection title, document title, section
 * title (the default), and figure title. Use the fontVariation visualization
 * option to set one of these.
 *
 * As with all frame families, the enter key has no effect. Authors will generally
 * understand why this is, as allowing it would create two headings for one
 * document.
 *
 * Use this for titles of collections, documents, sections, and figures.
 *
 * The following visualization options are visualized by this family:
 *
 * - {@link CvkFontVariation | fontVariation}
 *
 * The following widget areas are available:
 *
 * - blockHeaderLeft
 * - blockHeaderRight
 * - blockBefore
 * - blockAfter
 * - blockFooter
 * - blockOutsideBefore
 * - blockOutsideAfter
 *
 * This family has a number of additional options which affect how it behaves:
 *
 * - isRemovableIfEmpty
 *
 * The following visualization options are visualized by this family:
 *
 * - textAlign
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsTitleFrame(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel?: XQExpression | string, options?: CvkOptions): void;
