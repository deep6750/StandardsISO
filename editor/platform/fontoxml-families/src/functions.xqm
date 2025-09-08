module namespace fonto = 'http://www.fontoxml.com/functions';

(:~
 : Determines whether the given node is visualized as a block. 
 : Nodes of a block-level family are of block layout, like 
 : configureAsFrame frame, configureAsStructure structure
 : or configureAsBlock block.
 :	 
 : Note that this does not mean this node is inside another block layout. 
 : Use fonto:in-inline-layout to determine the expected layout of this node.
 :	 
 : If block elements are used in spaces where they are expected to be inline, 
 : the element will be formatted as a block but keyboard behavior and layout
 : might not be as expected.
 :	 
 : This function directly uses the configured family for the given node. 
 : It may therefore not be used in configuration to determine the family
 : for this node.
 :
 : A common use case for this function is in XPath queries.
 :
 : @fontosdk
 :
 : @param The node to check
 : @return Whether the node is defined as block layout
 :)
declare %public function fonto:block-layout ($node as node()) as xs:boolean external;


(:~
 : Determines whether this node should be an inline, as determined by 
 : its parent's family. An inline element is an element which may be 
 : surrounded by text and other inline elements. It can occur in elements
 : configured as configureAsBlock block, 
 : configureAsInlineFrame inline frame, 
 : configureAsInlineFormatting inline formatting
 : and their derivatives.
 :
 : This XPath function can be used to configure the same element which may
 : occur in both inline as well as in block form using SX configuration.
 :
 : @fontosdk
 :
 : @param The node to check
 : @return Whether the node is defined as in-inline layout
 :)
 declare %public function fonto:in-inline-layout ($node as node()) as xs:boolean external;

 (:~
 : Determines whether the given node is configured as removed. 
 : This functions can be used to prevent matching things in a metadata
 : part of the document, for instance.
 :
 : @fontosdk
 :
 : @param The node to check
 : @return Whether the node is defined as removed
 :)
 declare %public function fonto:is-removed ($node as node()) as xs:boolean external;

(:~
 : Returns the markup label of the given node. The markup label of
 : a node may be configured using the 'markupLabel' property in configureProperties
 :
 : @fontosdk
 :
 : @param The node to resolve the markup label of
 : @return The markup label of the node
 :)
 declare %public function fonto:markup-label ($node as node()) as xs:string external;

(:~
 : Returns the contents of the "title" of the given node. This can be
 : configured using the 'titleQuery' property in configureProperties
 :
 : @fontosdk
 : 
 : @param The node to resolve the contents of the title of
 : @return The contents of a title for this node
 :)
 declare %public function fonto:title-content ($node as node()) as xs:string external;