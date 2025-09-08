let e=e=>e,t;import r from"fontoxml-editor/src/context-menu/renderElementContextMenu";import o from"fontoxml-selectors/src/xq";import n from"../cellSelectionManager";const l=o(t||(t=e`
let $firstTableAncestor := (ancestor-or-self::node()[fonto:is-table(.)][1])/parent::node()
return
	if (empty($firstTableAncestor)) then
		()
	else
		ancestor-or-self::node()[fonto:is-table-part(.) and . >> $firstTableAncestor] => reverse()`));export default function s(e,t){const o=n.getAreCellsSelected();if(!o){return null}return r(e,t,l)}