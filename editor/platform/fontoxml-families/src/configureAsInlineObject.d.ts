import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CreateInnerJsonMlFamilyOptions, CvkOptions } from './types';
/**
 * @remarks
 * Use this family when the inline object represents the entire subtree starting
 * at the configured node. Children are not rendered automatically. Use {@link
 * configureAsInlineObjectInFrame} if you need children to be rendered normally.
 *
 * Objects are displayed as themselves.
 *
 * Objects can be deleted by pressing Backspace or Delete twice: the first press
 * selects the frame to help the author understand what will happen.
 *
 * Use this family if you need an inline element to have a custom visual
 * representation and/or custom behavior which cannot be accomplished by any of the
 * other inline families.
 *
 * Use the {@link createInnerJsonMl} callback to render the object to HTML.
 *
 * A clickOperation may be used to execute something on click.
 *
 * The following widget areas are available:
 *
 * - inlineBefore
 * - inlineAfter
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
export default function configureAsInlineObject(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CreateInnerJsonMlFamilyOptions & CvkOptions): void;
