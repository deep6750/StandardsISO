module namespace fonto = "http://www.fontoxml.com/functions";

declare %public function fonto:serialize-as-jsonml ($node as node()) as item() {
	if ($node/self::element()) then
		array {
			name($node),
			map:merge($node/attribute::node()/map:entry(name(.), string(.))),
			$node/child::node()/fonto:serialize-as-jsonml(.)
		}
	else if ($node/self::text()) then string($node)
	else if ($node/self::processing-instruction()) then ["?" || name($node), string($node)]
	else if ($node/self::comment()) then ["!", string($node)]
	else ()
};
