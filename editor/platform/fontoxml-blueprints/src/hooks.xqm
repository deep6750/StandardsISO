module namespace hooks = "http://www.fontoxml.com/functions/hooks";

(:~
 : Indicates the changes made by the XQuery-based mutation hook should be applied to the document,
 : provided the result is valid.
 :
 : @fontosdk
 :
 : @return Return the value produced by this function from an XQuery-based mutation hook.
 :)
declare %public function hooks:ok() as map(*) {
	map{"internal-special-ok-property": "really-ok"}
};

(:~
 : Indicates the current operation should not be allowed in the current situation.
 :
 : Any changes made to the document, either by this mutation hook or by any other participant in the
 : operation, will be ignored.
 :
 : @fontosdk
 :
 : @return Return the value produced by this function from an XQuery-based mutation hook.
 :)
declare %public function hooks:not-allowed() as map(*) {
	map{"internal-special-ok-property": "really-not-ok"}
};