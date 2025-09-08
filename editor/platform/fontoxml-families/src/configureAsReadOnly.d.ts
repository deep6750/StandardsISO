import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
/**
 * @remarks
 * Configures elements or documents matching the selector as read only. Children
 * of read only elements or documents may not be altered in any way.
 *
 * To allow annotations in read only elements or documents, the
 * `allowAnnotations` property on the `options` object can be set to true. When
 * this property is not set or is set to false, annotations in the configured
 * element(s) can not be added edited or removed.
 *
 * Note that elements configured as read only can still be removed or replaced,
 * unless they are a descendant of another read only element themselves.
 *
 * Note that this configuration function should be used in addition to a family
 * configuration function. This function does not replace any other
 * configureAs\* configuration function.
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule - The sxModule to use for configuring the elements.
 * @param selector - The selector for elements on which to apply the
 *                   configuration.
 * @param options  - The configuration options.
 */
export default function configureAsReadOnly(sxModule: SxModule, selector: XPathTest | XQExpression, options?: {
    /**
     * Set to true to allow adding, editing and removing annotations in the
     * configured element(s).
     *
     * @fontosdk
     */
    allowAnnotations?: boolean;
}): void;
