let o=o=>o,r;import t from"fontoxml-blueprints/src/readOnlyBlueprint";import e from"fontoxml-dom-utils/src/domInfo";import n from"fontoxml-selectors/src/evaluateXPathToBoolean";import i from"fontoxml-selectors/src/xq";import s from"./isRangeMatchingNodeSpec";export default function f(f,m){return s(f,(s=>(!e.isProcessingInstruction(s)||!s.target.startsWith("fontoxml-"))&&n(i(r||(r=o`
				ancestor-or-self::node()[
					fonto:is-hierarchy-root(.) or fonto:is-removed(.)
				][1][
					not(fonto:is-hierarchy-root(.)) or
					(fonto:is-hierarchy-root(.) and fonto:is-removed(.))
				]
			`)),s,t,null,{currentHierarchyNodeId:m})))}