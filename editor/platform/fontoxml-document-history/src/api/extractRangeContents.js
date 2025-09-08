let e=e=>e,t,r,o,n,a;import s from"fontoxml-blueprints/src/Blueprint";import l from"fontoxml-blueprints/src/BlueprintRange";import f from"fontoxml-clipboard/src/populateDataTransfer";import d from"fontoxml-selectors/src/evaluateXPathToBoolean";import i from"fontoxml-selectors/src/evaluateXPathToNodes";import c from"fontoxml-selectors/src/xq";import m from"./changelogNamespaceResolver";export default function p(p,h,u,x,g){if(!h.clipboardData){return}h.preventDefault();const v=new s(p);i(c(t||(t=e`
			(: We want all elements which are related to the range :)
			(ancestor-or-self::* | descendant::*)/(
			   (: Which are FXD elements (like fxd:text):)
			   self::fxd:* |
			   (: Or are FXD attributes themselves:)
			   @fxd:* |
			   (: And we want removed elements. These might be marked as seen:)
			   .[@fxd:deletion]
			)`)),u.commonAncestorContainer,v,{changesMarkedAsSeen:x},{namespaceResolver:m}).forEach((function(t){if(!d(c(r||(r=e`ancestor-or-self::document-node()`)),t,v)){return}if(d(c(o||(o=e`self::attribute() and self::fxd:*`)),t,v,null,{namespaceResolver:m})){v.removeAttributeNode(t.ownerElement,t);return}if(d(c(n||(n=e`@fxd:deletion and @fxd:changeId = array:flatten($changesMarkedAsSeen)`)),t,v,{changesMarkedAsSeen:x},{namespaceResolver:m})){v.removeChild(v.getParentNode(t),t);return}if(d(c(a||(a=e`self::fxd:*`)),t,v,null,{namespaceResolver:m})){if(u.startContainer===t){const e=v.getParentNode(t);const r=v.getChildNodes(e).indexOf(t);u.setStart(e,r+u.startOffset)}if(u.endContainer===t){const e=v.getParentNode(t);const r=v.getChildNodes(e).indexOf(t);u.setEnd(e,r+u.endOffset)}v.getChildNodes(t).forEach((function(e){v.insertBefore(v.getParentNode(t),e,t)}));v.removeChild(v.getParentNode(t),t)}}));f(h.clipboardData,l.createFromRange(v,u),v,g);v.destroy()}