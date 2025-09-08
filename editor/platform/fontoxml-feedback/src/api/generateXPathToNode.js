let o=o=>o,r;import e from"fontoxml-blueprints/src/readOnlyBlueprint";import t from"fontoxml-selectors/src/evaluateXPathToString";import n from"fontoxml-selectors/src/xq";const s=n(r||(r=o`"/*[1]" ||
(for $ancestor in ancestor-or-self::node()[parent::element()]
return
"/node()[" || count($ancestor/preceding-sibling::node()) + 1 || "]"
) => string-join()`));export default function l(o){return t(s,o,e)}