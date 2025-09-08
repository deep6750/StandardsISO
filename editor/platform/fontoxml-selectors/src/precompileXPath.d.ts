/**
 * @remarks
 * This is a no-op, this function no longer has any effect because the benefits of
 * precompiling XPaths asynchronously did not affect the overall performance enough
 * to justify the effort needed to correctly use it.
 *
 * @deprecated This API is deprecated.
 *
 * @fontosdk
 *
 * @param xpathString - The XPath expression to pre-compile
 *
 * @returns Resolves to the XPath expression when pre-compilation is complete.
 */
export default function precompileXPath(xPathString: string): Promise<string>;
