import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkOptions } from './types';
/**
 * @remarks
 * Configure common properties for nodes matching the given selector.
 *
 * If a property is not provided, the value for this property of a more generic
 * selector is used.
 *
 * # Example:
 *
 * ```javascript
 * import configureAsInlineFrame from 'fontoxml-families/src/configureAsInlineFrame';
 * import configureProperties from 'fontoxml-families/src/configureProperties';
 *
 * // Configure all 'hi' elements as inline frames
 * configureAsInlineFrame(sxModule, 'self::hi');
 *
 * // But if they are @rend="sub", they should be subscript
 * configureProperties(sxModule, 'self::hi[@rend="sub"]', { baseline: 'subscript' });
 *
 * // And if they are @rend="bold", they should be bold
 * configureProperties(sxModule, 'self::hi[@rend="sub"]', { weight: 'bold' });
 * ```
 *
 * @fontosdk importable
 * @category CVK families
 *
 * @param sxModule - The sxModule to use for configuring the elements.
 * @param selector - The selector for elements on which to apply the configuration.
 * @param options  - The configuration options.
 */
declare function configureProperties(sxModule: SxModule, selector: XPathTest | XQExpression, options: CvkOptions): void;
export default configureProperties;
