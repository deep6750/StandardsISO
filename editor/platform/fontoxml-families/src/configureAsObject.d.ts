import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CreateInnerJsonMlFamilyOptions, CvkOptions } from './types';
/**
 * @remarks
 * An object may contain arbitrary HTML. Therefore, its inner display and behavior
 * are not controlled by Fonto. Examples of this family are media objects and
 * formulas.
 *
 * The element itself is not visible by default. Objects are recognizable by their
 * content, which can be anything.
 *
 * As Fonto doesn't edit objects, we define no keyboard flow inside them. Objects
 * cannot be deleted by pressing Backspace or Delete.
 *
 * Objects are 'closed' in terms of cursor navigation. They do not allow the cursor
 * to exit nor enter it by pressing the arrow keys or when using operations like
 * {@link set-cursor-to-first-text-position}.
 *
 * Use this family if you need an element to have a custom visual representation
 * and/or custom behavior which cannot be accomplished by any of the other
 * families. Use the {@link createInnerJsonMl} callback to render the object to
 * HTML.
 *
 * A clickOperation may be used to execute something on click.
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
 * The following visualization options are visualized by this family:
 *
 * - textAlign
 *
 * This family has another additional option which affect how it behaves:
 *
 * - createInnerJsonMl
 *
 * Want to do something asynchronous in the `createInnerJsonMl` callback is synchronous? {@link
 * https://www.fontoxml.com/blog/fonto-why-how-how-do-i-do-async-things-in-a-template/ We have a blog
 * post explaining how that works}.
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule    - The sxModule to use for configuring the elements.
 * @param selector    - The selector for elements on which to apply the configuration.
 * @param markupLabel - The markup label for the configured elements.
 * @param options     - The configuration options.
 */
export default function configureAsObject(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CreateInnerJsonMlFamilyOptions & CvkOptions): void;
