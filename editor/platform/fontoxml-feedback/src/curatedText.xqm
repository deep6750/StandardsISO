module namespace fonto-feedback = "http://www.fontoxml.com/feedback";
import module namespace fonto = "http://www.fontoxml.com/functions";

declare function fonto-feedback:get-end-of-block-nodes(
	$node as node()?
) as node()* external;

(:~
 : This function returns either a string containing a single newline character
 : or an empty sequence. The newline character is returned for break tokens or
 : nodes that are a transisition from an inline context to a block context.
 :
 : Elements that have an inner layout type of inline and a layout type of block
 : are configured as one of these families:
 :  - Block
 :  - FrameWithBlock
 :  - FrameWithBreakableBlock
 :  - GroupWithBlock
 :  - GroupWithLine
 :  - Line
 :  - TitleFrame
 :
 : Elements that are a break token or may act as one are configured as one of
 : these families:
 :  - BreakElement
 :  - InclusionInFrame
 :  - InlineImage
 :  - InlineObject
 :)
declare %private function fonto-feedback:get-newline-for-element (
	$node as node(),
	$nodesWhichNeedNewlines as node()*,
	$isFirstCall as xs:boolean,
	$isInclusionReferenceElement as xs:boolean,
	$isInclusionTargetElement as xs:boolean
) as xs:string? {
	(: The first call should not generate a newline, for example, getting the curated text from a paragraph element, no inline to block border is crossed :)
	(: If there is only one node which needs a newline it shouldn't have to be generated :)
	if ($isFirstCall) then
		()
	else if ($isInclusionTargetElement) then
		let $innerLayoutType := if ($isInclusionReferenceElement) then
				(: Inclusions are always objects, but the placeholders directly contain text :)
				"inline"
			else
				fonto:inner-layout-type($node)
		let $outerLayoutType := fonto:metadata-property($node, 'layout-type')

		return if (
			($innerLayoutType = "inline" and $outerLayoutType = "block")
			or
			($innerLayoutType = "object" and $outerLayoutType = "inline")
		) then
			codepoints-to-string(10)
		else
			()
	else if ($isInclusionReferenceElement) then
	(: use fonto:block-layout :)
		if (fonto:metadata-property($node, "layout-type") = "block") then
			codepoints-to-string(10)
		else
			()
	else if ($node = $nodesWhichNeedNewlines) then
		codepoints-to-string(10)
	else
		()
};

(:~
 : This function recursively converts a given node and its children to a single
 : string or an empty sequence. Elements are converted recursively. The contents
 : of a text node are returned as a string. An empty sequence is returned for
 : any other type of node.
 :)
declare %private function fonto-feedback:convert-node-to-text (
	$node as node(),
	$processedNodes as node()*,
	$endOfBlockNodes as node()*,
	$isFirstCall as xs:boolean,
	$isNodeInclusionTarget as xs:boolean
) as xs:string {
	typeswitch ($node)
		(: Text can be returned anytime :)
		case text()
			return string($node) || fonto-feedback:get-newline-for-element($node, $endOfBlockNodes, $isFirstCall, false(), $isNodeInclusionTarget)

		(: Elements can be converted if they're not skippable or removed :)
		case element() | document-node()
			return
				let $boundaryType := fonto:content-boundary-type($node)
				return
					if ($boundaryType = ("skippable", "removed")) then
						(: Ignore skippable and removed elements :)
						""
					else if ($processedNodes[. is $node]) then
							(
								"�",
								fonto-feedback:get-newline-for-element($node, $endOfBlockNodes, $isFirstCall, true(), $isNodeInclusionTarget)
							) => string-join()
					else
						(: Only interruptions can be an inclusion. :)
						let $resolveReferenceFunction := if ($boundaryType = "interruption") then fonto:metadata-property($node, "resolve-inclusion-function") else ()
						return
							if (not(empty($resolveReferenceFunction))) then
								(: A resolve reference function has been set for this element, execute it to get its target :)
								let	$namespaceURI := $resolveReferenceFunction("namespaceUri"),
									$functionName := $resolveReferenceFunction("functionName"),
									$result := fonto:call-resolve-reference-function($namespaceURI, $functionName, $node),
									$state := $result("state")
								return
									if ($state = "loaded") then
										let $targets := array:flatten($result("inclusion-target"))
										return
											if ($isFirstCall and count($targets) = 1)
											(: Act as if the target of the reference replaces the reference. This does not generate a newline for the reference or target :)
											(: Set isTarget to false since we handle a single target node as if the target node was passed :)
											then fonto-feedback:convert-node-to-text($targets, ($processedNodes, $node), (), true(), false())
											(: Act as if the reference node is passed to fonto:curated-text-in-node(). :)
											(: Do not call get-newline-for-element for $node, because we act like it is replaced by its inclusion targets :)
											else ($targets ! fonto-feedback:convert-node-to-text(., ($processedNodes, $node), (), false(), true())) => string-join()
									else
										(
											(: errored state returns a �, loading or unloaded states return … :)
											if ($state = "errored") then "�" else "…",
											fonto-feedback:get-newline-for-element($node, $endOfBlockNodes, $isFirstCall, true(), $isNodeInclusionTarget)
										) => string-join()
							else
								(: Convert elements to text recusively :)
								(: Only the child nodes of elements which support block layout can have newline :)
								let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes($node)
								return
								(
									$node/node() ! fonto-feedback:convert-node-to-text(., ($processedNodes, $node), $nodesWhichNeedNewlines, false(), false()),
									fonto-feedback:get-newline-for-element($node, $endOfBlockNodes, $isFirstCall, false(), $isNodeInclusionTarget)
								) => string-join()

		(: Return nothing for any other type of node :)
		default return ""
};

(:~
 : This function will return the curated text from a given node. Any text
 : content under detached and removed nodes will be ignored. Newline characters
 : will be inserted in places where a boundary from inline context to a block
 : context is crossed. Newline characters will also be inserted for break
 : elements.
 :
 : Please be aware that calling this function will fail if the argument is not
 : exactly a single node. When using a path or other expression that may result
 : in zero or multiple nodes, consider using an expression such as the following
 : to avoid errors:
 :
 : ```
 : string-join(./title ! fonto:curated-text-in-node())
 : ```
 :
 : @param  $node  The node to return the curated text of.
 : @return        A string containing the curated text.
 :)
declare %public function fonto-feedback:curated-text-in-node (
	$node as node()
) as xs:string {
	fonto-feedback:convert-node-to-text($node, (), (), true(), false())
		=> replace(codepoints-to-string(10) || "+", codepoints-to-string(10))
		=> replace(codepoints-to-string(10) || "$|^" || codepoints-to-string(10), "")
};

(:~
 : This function will return the curated text from a given range. Any text
 : content under detached and removed nodes will be ignored. Newline characters
 : will be inserted in places where a boundary from inline context to a block
 : context is crossed. Newline characters will also be inserted for break
 : elements.
 :
 : This function will return an empty sequence when the given range is invalid.
 :
 : @param  $startContainer The start node of the given range.
 : @param  $startOffset    The start offset of the given range.
 : @param  $endContainer   The end node of the given range.
 : @param  $endOffset      The end offset of the given range.
 : @return                 A string containing the curated text.
 :)
declare %public function fonto-feedback:curated-text-in-range (
	$startContainer as node(),
	$startOffset as xs:numeric,
	$endContainer as node(),
	$endOffset as xs:numeric
) as xs:string? {
	let $isStartContainerTextNode := $startContainer instance of text()
	let $isEndContainerTextNode   := $endContainer instance of text()

	return (
		if ($startContainer is $endContainer) then
			(: The start position and end position are located in the same node. :)

			if ($startOffset = $endOffset) then
				(: Collapsed range, return. :)
				""

			else if ($startOffset > $endOffset) then
				(: The start offset lies behind the end offset, invalid range :)
				()

			else if ($isStartContainerTextNode) then
				(:
					The container is a text node, return the substring of its text content. Note
					that, in XPath/XQuery, the first character of a string is located at index 1.
				:)
				fn:substring($startContainer, $startOffset + 1, $endOffset - $startOffset)

			else
				(:
					Both containers must be elements or document nodes (rare case), convert the
					nodes between the start and end positions.
				:)
				let $childNodes             := $startContainer/node()
				let $shouldIncludeFromStart := $startOffset = 0
				let $shouldIncludeToEnd     := $endOffset = count($childNodes)
				let $childNodesToConvert    :=
					if ($shouldIncludeFromStart and $shouldIncludeToEnd) then
						(: Return all nodes if the range starts at the first possible position and end at the last possible position. :)
						$childNodes

					else if ($shouldIncludeFromStart) then
						(: Return all nodes that occur before the end position in document order. :)
						$childNodes[. << $childNodes[$endOffset + 1]]

					else if ($shouldIncludeToEnd) then
						(: Return all nodes that occur after the start position in document order. :)
						$childNodes[. >> $childNodes[$startOffset]]

					else
						(: Return all nodes between the start and the end positions. :)
						$childNodes[. >> $childNodes[$startOffset] and . << $childNodes[$endOffset + 1]]
				let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes($startContainer)

				(: Convert the selected nodes to text :)
				return $childNodesToConvert ! fonto-feedback:convert-node-to-text(., (), $nodesWhichNeedNewlines, false(), false())

		else
		let $commonAncestor         := ($startContainer/ancestor-or-self::* intersect $endContainer/ancestor-or-self::*)[last()]
		let $startContainerAncestor := $startContainer/ancestor-or-self::node()[. >> $commonAncestor][last()]
		let $endContainerAncestor   := $endContainer/ancestor-or-self::node()[. >> $commonAncestor][last()]
		(: This is to detect the situation in which the start container of the range is a descendant of the end
		   container. This happens when, for example, the range starts in a text node and ends in the paragraph
		   containing it. The other way around poses the same problems. :)
		let $startContainerIsEndContainerDescendant := $endContainer/descendant::node()[. is $startContainer]
		let $endContainerIsStartContainerDescendant := $startContainer/descendant::node()[. is $endContainer]
		(: Ranges are invalid when the start container comes after the end container in document order. An exception to
		   that rule is the above situation. We still have to check wheter the position of the end position is located
		   before the ancestry of the start container, since that is an invalid range too. :)
		let $isRangeInvalid         := if ($startContainerIsEndContainerDescendant)
			then $endOffset < $startContainerAncestor/preceding-sibling::node() => count()
			else $startContainer >> $endContainer
		return
			if ($isRangeInvalid) then
				()

			else
				let $nodeToSelectFrom       := if ($endContainerIsStartContainerDescendant)
					then $commonAncestor/child::node()[$startOffset]
					else $startContainerAncestor
				let $nodeToSelectUntil      := if ($startContainerIsEndContainerDescendant)
					then $commonAncestor/child::node()[$endOffset + 1]
					else $endContainerAncestor
				let $nodesBetween           :=
					if ($nodeToSelectFrom and $nodeToSelectUntil)
						then $commonAncestor/child::node()[. >> $nodeToSelectFrom and . << $nodeToSelectUntil]
					else if ($nodeToSelectFrom)
						then $commonAncestor/child::node()[. >> $nodeToSelectFrom]
					else if ($nodeToSelectUntil)
						then $commonAncestor/child::node()[. << $nodeToSelectUntil]
					else
						()
				(: Find nodes after the start position if the position is not located in a text node :)
				let $followingSiblingsOfStartContainer :=
					if ($isStartContainerTextNode or $startContainer is $commonAncestor) then
						()
					else
						$startContainer/child::node() => subsequence($startOffset + 1)

				(:
					Find all following siblings of the ancestors of the start container. This search is
					limited to the node that is an ancestor of the start container and a child node of
					the common ancestor. This prevents selecting nodes already contained by the
					$nodesBetween variable.
				:)
				let $followingSiblingsOfStartContainerAncestry :=
					(
						let $ancestryToConsider := $startContainer/ancestor-or-self::node()[. >> $startContainerAncestor]
						(:
							Reverse the ancestry sequence. The sequence will be stored in document
							order, however, we want to work our way up from the start container.
						:)
						return reverse($ancestryToConsider) ! (
							let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes(./parent::node())
							return
								fonto-feedback:get-newline-for-element(., $nodesWhichNeedNewlines, false(), false(), false()),
								following-sibling::node() ! (
									let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes(./parent::node())
									return fonto-feedback:convert-node-to-text(., (), $nodesWhichNeedNewlines, false(), false()))
						)
					)

				(: Find nodes before the end position if the position is not located in a text node :)
				let $precedingSiblingsOfEndContainer :=
					if ($isEndContainerTextNode or $endContainer is $commonAncestor) then
						()
					else
						$endContainer/child::node() => subsequence(1, $endOffset)

				(: The same as above, except for inserting newlines. :)
				let $precedingSiblingsOfEndContainerAncestry := $endContainer/ancestor-or-self::node()[. >> $endContainerAncestor]/preceding-sibling::node()

				return
					(
						if ($isStartContainerTextNode) then fn:substring($startContainer, $startOffset + 1) else (),

						let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes($followingSiblingsOfStartContainer[1]/parent::node())
						return $followingSiblingsOfStartContainer ! fonto-feedback:convert-node-to-text(., (), $nodesWhichNeedNewlines, false(), false()),

						$followingSiblingsOfStartContainerAncestry,

						if ($startContainerAncestor) then
							let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes($startContainerAncestor/parent::node())
							return fonto-feedback:get-newline-for-element($startContainerAncestor, $nodesWhichNeedNewlines, false(), false(), false())
						else (),

						let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes($nodesBetween[1]/parent::node())
						return $nodesBetween ! fonto-feedback:convert-node-to-text(., (), $nodesWhichNeedNewlines, false(), false()),

						(:
							TODO: The following bit of code can be optimized by moving the
							get-end-of-block-nodes call out of the ! operator, however, the sequence
							here consists of multiple "layers" of ancestor siblings, so that should
							be refactored.
						:)
						$precedingSiblingsOfEndContainerAncestry ! (
							let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes(./parent::node())
							return fonto-feedback:convert-node-to-text(., (), $nodesWhichNeedNewlines, false(), false())),

						let $nodesWhichNeedNewlines := fonto-feedback:get-end-of-block-nodes($precedingSiblingsOfEndContainer[1]/parent::node())
						return $precedingSiblingsOfEndContainer ! fonto-feedback:convert-node-to-text(., (), $nodesWhichNeedNewlines, false(), false()),

						if ($isEndContainerTextNode) then fn:substring($endContainer, 1, $endOffset) else ()
					)
		)
		=> string-join()
		=> replace(codepoints-to-string(10) || "+", codepoints-to-string(10))
		=> replace(codepoints-to-string(10) || "$|^" || codepoints-to-string(10), "")
};
