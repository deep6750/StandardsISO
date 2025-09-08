module namespace fonto = 'http://www.fontoxml.com/functions';

declare %public function fonto:get-column-index ($node as node()) as xs:integer? external;

declare %public function fonto:selected-table-cells () as element()* external;

declare %public function fonto:is-table-cell ($node as node()) as xs:boolean external;

declare %public function fonto:furthest-table-cell-at($selectedTableCells as element()*, $direction as xs:string) as element()? external;

declare %public function fonto:furthest-selected-table-cell-at ($direction as xs:string) as node()? {
	let $selectedTableCells := fonto:selected-table-cells()
	return
		if (empty($selectedTableCells)) then
			fonto:selection-common-ancestor()/ancestor-or-self::*[fonto:is-table-cell(.)][1]
		else
			fonto:furthest-table-cell-at($selectedTableCells, $direction)
};