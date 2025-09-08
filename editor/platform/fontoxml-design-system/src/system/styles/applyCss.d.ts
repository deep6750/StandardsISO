import type { ApplyCssResult, ApplyCssRule } from '../../types';
/**
 * @remarks
 * Generate a set of attributes that apply the given CSS styles. Styles should use
 * camelCase for property names, and may use nested selectors, media queries etc.
 *
 * @fontosdk importable
 * @category Design system utilities
 *
 * @param styles - One or multiple object with style rules to apply.
 *
 * @returns A mapping of attribute values by attribute names. Spread this mapping
 * onto an element defined in JSX to apply the given styles to said element. eg.
 * `const styles = applyCss({ color: 'blue' });` and `<div {...styles} />`.
 */
export default function applyCss(styles: ApplyCssRule | ApplyCssRule[]): ApplyCssResult;
