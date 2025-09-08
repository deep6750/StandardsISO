import type { XPathTest, XQExpression } from 'fontoxml-selectors/src/types';
import type { CvkWidget } from './types';
/**
 * @remarks
 * This widget is used to display a different bullet for every new level of some
 * structure. This can, for example, be used to automatically style nested
 * list-like structures.
 *
 * If there are more ancestors then bullet styles, the bullet style at
 * `ancestor_count mod bullet_count` will be used.
 *
 * @fontosdk importable
 * @category CVK widgets
 *
 * @param bullets      - Array of bullets to use for each level in the hierarchy. A bullet can be
 *                       any string, any unicode character (expressed with `\u`), or `'empty'` for a
 *                       zero-width space (`\u200B`).
 * @param itemSelector - An {@link XPathTest} or {@link XQExpression} which should resolve to true
 *                       for every ancestor that should be considered as level.
 */
export default function createHierarchicalBulletingWidget(bullets: string[], itemSelector: XPathTest | XQExpression): CvkWidget;
