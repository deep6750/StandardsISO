module namespace fonto-doc-load = "http://www.fontoxml.com/functions/document-loading";

import module namespace fonto = "http://www.fontoxml.com/functions";

(:~
 : Get the state of loading a document. May return either the current state or the request to
 : load a document
 :
 : @param  $remote-document-id  The remote id of the document to try to load.
 : @return	This function returns its state or intent, ie. load the document
 :)
declare %private function fonto-doc-load:load-document ($remote-document-id as xs:string) as map(*) {
	if (fonto:is-document-loaded($remote-document-id)) then
		map {
			"state": "loaded",
			"document": fonto:document($remote-document-id)/*
		}
	else if (fonto:is-document-errored($remote-document-id)) then
		map {
			"state": "errored"
		}
	else
		map {"state": "request-to-load", "remote-document-id": $remote-document-id}
};

(:~
 : Resolve a content reference
 :
 : @see configureAsInclusion
 : @see configureAsInclusionInFrame
 :
 : @param  $remote-document-id  The remote id of the document in which the reference resides.
 : @param  $find-target-node  A callback that will be called to find the node(s) to which the reference points
 : @return	This function returns its state or intent, ie. load the document. This should be returned from the function configured in configureAsInclusion(InFrame)
 :)
declare %public function fonto-doc-load:resolve-content-reference (
	$remote-document-id as xs:string,
	$find-target-node as function (node()) as node()*
) as map(*) {
	let $loadDocumentResult := fonto-doc-load:load-document($remote-document-id)
	return if ($loadDocumentResult("state") != "loaded")
		then $loadDocumentResult
		else
			let $target := $loadDocumentResult("document") => $find-target-node() return
				if ($target) then
					$loadDocumentResult => map:put("inclusion-target", array{$target}) => map:remove("document")
				else
					map { "state": "errored" }
};
