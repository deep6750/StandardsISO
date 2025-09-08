let t=t=>t,o,e;import n from"fontoxml-configuration/src/configurationManager";import r from"fontoxml-documents/src/documentsManager";import a from"fontoxml-families/src/configureProperties";import i from"fontoxml-selectors/src/addExternalValue";import s from"fontoxml-selectors/src/registerCustomXPathFunction";import c from"fontoxml-selectors/src/xq";import f from"./api/contentQualityAnnotationsCollection";import l from"./custom-xpath-functions/getObservedNodes";import d from"./widget/createContentQualityStructureWidget";const m=n.get("enable-content-quality");const u=new Map;export default function p(n){if(!m){return}a(n,c(o||(o=t`self::*[
			(exists(fonto:metadata-property(., 'block-types')) or fonto:is-table(.))
			and not(fonto:metadata-property(., 'is-sheet-frame'))
			and not(
				ancestor::*[
					not(fonto:metadata-property(., 'is-sheet-frame')) and
					exists(fonto:metadata-property(., 'block-types'))
				]
			)
			and descendant-or-self::*[fonto:has-content-quality-annotation(.)]
		]`)),{blockOutsideAfter:{contentQualityStructureCheckWidget:{widget:d(),priority:0}}});a(n,c(e||(e=t`self::*[
			fonto:metadata-property(., 'is-sheet-frame')
			and fonto:has-content-quality-annotation(.)
		]`)),{blockHeaderRight:{contentQualityStructureCheckWidget:{widget:d(true),priority:0}}});const p=i("http://www.fontoxml.com/functions","has-content-quality-annotation","node()","xs:boolean",false);f.annotationsChangedNotifier.addCallback((()=>{const t=new Set(Array.from(u.keys()));const o=f.getAnnotations().filter((t=>t.isAnnotatingStructure));o.forEach((o=>{const e=r.getNodeById(o.chunkNodeId);const n=o.chunkNodeId;if(!e){t.delete(n);return}void p(e,true);if(u.has(n)){t.delete(n)}else{u.set(n,e)}}));if(t.size>0){t.forEach((t=>{const o=u.get(t);void p(o,false);u.delete(t)}))}}));s(...l)}