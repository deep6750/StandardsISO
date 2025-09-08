import type { StatusbarContentConfig } from './types';
/**
 * @remarks
 * Add arbitrary content to Fonto's statusbar.
 *
 * Call this in the `install.js` of the package providing the React component to
 * use as the statusbar's content. Statusbar content is ordered from left to right
 * by decreasing priority: content with higher priority is shown on the left.
 *
 * @fontosdk importable
 *
 * @param content -
 */
export default function registerEditorStatusbarContent(content: StatusbarContentConfig): void;
