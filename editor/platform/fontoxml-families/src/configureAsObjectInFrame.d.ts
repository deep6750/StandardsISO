import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CreateInnerJsonMlFamilyOptions, CvkOptions } from './types';
/**
 * @remarks
 * Use this family when an object can contain other elements which should be
 * rendered.
 *
 * The meaning that this family indicates is visualized through a border and
 * optionally a background color to delimit the content to which the semantics
 * apply.
 *
 * Elements belonging to this family cannot be split in two by pressing Enter, and
 * two adjacent elements will not be merged into one. Either would defeat the
 * purpose of semantics.
 *
 * Use this family for objects which can contain other elements which should be
 * rendered. For example an desc element, which contains a description of the
 * object.
 *
 * Use the {@link createInnerJsonMl} callback to render the object to HTML.
 *
 * A clickOperation may be used to execute something on click, like so the
 * doubleClickOperation may be used to execute an operation on double-click.
 *
 * The following visualization options are visualized by this family:
 *
 * - backgroundColor
 * - showWhen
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
 * - createInnerJsonMl
 * - clickOperation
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
export default function configureAsObjectInFrame(sxModule: SxModule, selector: XPathTest | XQExpression, markupLabel: XQExpression | string | undefined, options: CreateInnerJsonMlFamilyOptions & CvkOptions): void;
