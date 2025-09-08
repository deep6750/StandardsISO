let e=e=>e,t,n,o,i,a,d,s;function r(){return r=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)({}).hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},r.apply(null,arguments)}import l from"fontoxml-blueprints/src/readOnlyBlueprint";import c from"fontoxml-localization/src/t";import h from"fontoxml-selectors/src/xq";import{getGridModel as f}from"fontoxml-table-flow/src/indexedTableGridModels";import u from"../../changelog/evaluateXPathOnChangelogToBoolean";import g from"../../changelog/evaluateXPathOnChangelogToNumber";import m from"../../changelog/evaluateXPathOnChangelogToString";import b from"../getHistoricalMarkupLabel";import{findAdjacentColumnChangeIds as x,findAdjacentRowChangeIds as p}from"./tableUtils";function $($,y,k,w,v){const I=v?h(t||(t=e`@fxd:addition`)):h(n||(n=e`@fxd:deletion`));const N=$[0];const C=m(I,N);const R=m(h(o||(o=e`@fxd:addition`)),N);const T=m(h(i||(i=e`@fxd:deletion`)),N);const O=v?N.getAttribute("fxd:additionChangeId")||N.getAttribute("fxd:changeId"):N.getAttribute("fxd:changeId");const j=m(h(a||(a=e`let $blocks := array:for-each($changeNodes, function ($changeNode) {
					(: We want every outermost descendant inline-layout node which is not part of a nested addition :)
					let $blockNodes := $changeNode/descendant-or-self::*[./child::node()[fonto:inline-layout(.)]] => outermost()
					return
					if ($additionRevisionId and $isLookingForAdditions) then
						(:
						The change node itself is an addition, thus we must have an ancestor with an addition.
						If the found addition id it not the same as the one for the change node then it belongs to a later made addition.
						:)
						$blockNodes[
							(: Find the closest ancestor-or-self with an fxd:addition attribute :)
							./ancestor-or-self::*[@fxd:addition][1]
							(: Verify the addition id is equal to the one of the change node :)
							[./@fxd:addition = $additionRevisionId]
						]
					else if ($deletionRevisionId and not($isLookingForAdditions)) then
						(:
						The change node itself is a deletion, thus we must have an ancestor with an deletion.
						If the found deletion id it not the same as the one for the change node then it belongs to a later made deletion.
						:)
						$blockNodes[
							(: Find the closest ancestor-or-self with an fxd:deletion attribute :)
							./ancestor-or-self::*[@fxd:deletion][1]
							(: Verify the deletion id is equal to the one of the change node :)
							[./@fxd:deletion = $deletionRevisionId]
						]
					else
						$blockNodes
			   }) => array:flatten(),

			$blockStrings := $blocks/((descendant::text() except descendant::*[${0}]/text())/string() => string-join()),

			$joinedString := fn:for-each($blockStrings, function ($blockString) {
				   (: Remove redundant space on the sides of the text content
					(which is ignored by the browser when rendering anyway).
					This makes the outputted string smaller in some cases
					such as table cell or table row changes, which makes testing
					easier. :)

					$blockString => normalize-space()
			   }) => string-join(", ")

			return $joinedString`),I),null,{changeNodes:$,additionRevisionId:R,deletionRevisionId:T,isLookingForAdditions:v}).trim();const L=k[C];const S=b(N,Object.keys(k),C)||N.nodeName;const A={changeIdsWithContext:[{changeId:O,remoteDocumentId:w}],revisionId:C,timestamp:L.timestamp,userId:L.userId,userName:L.userName,markupLabel:S};const F=u(h(d||(d=e`self::fxd:text`)),N);if(F){return r({},A,{textContent:j,type:v?"text-inserted":"text-deleted"})}const P=y.some((function(e){return $.includes(e)}));if(P){const t=h(s||(s=e`(array:flatten($rootNodes)/ancestor-or-self::node()[${0}][1] intersect array:flatten($changeNodes)) => count()`),I);const n=g(t,null,{changeNodes:$,rootNodes:y});if(n){return r({},A,{type:`nested-root-nodes-${v?"inserted":"deleted"}`,textContent:j,nestedRootNodeCount:n})}}const q=f(N,l);if(q&&!("error"in q)){if(q.tableDefinition.isTableCell(N,l)){const e=x(q,N,"same-change-id");return r({},A,{markupLabel:c("column"),type:v?"table-columns-inserted":"table-columns-deleted",amount:1+e.length,textContent:j})}if(q.tableDefinition.isTableRow(N,l)){const e=p(q,N,"same-change-id");return r({},A,{markupLabel:c("row"),type:v?"table-rows-inserted":"table-rows-deleted",amount:1+e.length,textContent:j})}}return r({},A,{type:v?"element-inserted":"element-deleted",textContent:j})}export default $;