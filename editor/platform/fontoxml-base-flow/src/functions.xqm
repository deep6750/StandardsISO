(:~
 : XQuery 3.1 Functions.  
 :)

module namespace fonto = 'http://www.fontoxml.com/functions';

declare %public function fonto:node-id ($node as node()) as item() external;

declare %public function fonto:selection-common-ancestor () as node()? external;

declare %public function fonto:serialize-as-jsonml ($node as node()) as item() external;
