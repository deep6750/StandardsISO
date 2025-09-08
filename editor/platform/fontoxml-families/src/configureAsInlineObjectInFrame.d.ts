import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CreateInnerJsonMlFamilyOptions, CvkOptions } from './types';
/**
 * @remarks
 * Use this family to render the configured node as an object while also
 * rendering its children as normal. The object and any children will be wrapped
 * in a frame. Use {@link configureAsInlineObject} for elements that should not
 * render their children normally.
 *
 * Their semantic unity is visualised through a colored border and a background.
 *
 * Just like block frames, inline frames can’t be split in two and adjacent ones
 * will not merge. Inline frames can be deleted by pressing Backspace or Delete
 * twice: the first press selects the frame to help the author understand what will
 * happen.
 *
 * Use this family for inline objects which can contain other elements which should
 * be rendered. For example an desc element, which contains a description of the
 * object.
 *
 * Use the {@link createInnerJsonMl} callback to render the object to HTML. Note
 * that unlike the {@link configureAsInlineObject} family, the result of this
 * callback is rendered in an inline layout context to better match the layout of
 * the children of the element.
 *
 * A clickOperation may be used to execute something on click, like so the
 * doubleClickOperation may be used to execute an operation on double-click
 *
 * The following visualization options are visualized by this family:
 *
 * - backgroundColor
 * - showWhen
 *
 * The following widget areas are available:
 *
 * - inlineBefore
 * - inlineAfter
 *
 * This family has a number of additional options which affect how it behaves:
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
export default function configureAsInlineObjectInFrame(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CreateInnerJsonMlFamilyOptions & CvkOptions): void;
