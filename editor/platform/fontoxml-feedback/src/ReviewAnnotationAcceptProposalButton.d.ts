import type { FC } from 'react';
import ReviewProposalState from './ReviewProposalState';
/**
 * @fontosdk
 */
declare type Props = {
    /**
     * @remarks
     * The onProposalMerge callback function that is passed into your
     * CardContentComponent.
     *
     * @fontosdk
     */
    onProposalMerge: (...args: unknown[]) => unknown;
    /**
     * @remarks
     * The proposalState property that is passed into your CardContentComponent as
     * property on the reviewAnnotation prop.
     *
     * @fontosdk
     */
    proposalState: ReviewProposalState;
};
/**
 * @remarks
 * Use this component for an implementation of a button that accepts change
 * proposals. It uses the proposalState and the onProposalMerge properties that are
 * passed into your CardContentComponent.
 *
 * MUST READ: this component is only intended to be used on the /editor route in
 * the regular sidebar (not the sharing sidebar). It will not work when used on the
 * /review route. It must only be used when the annotation is selected. Read the
 * linked code from the reference configuration carefully.
 *
 * - {@link
 *   https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/ui/shared/CardFooter.jsx#L114}
 * - {@link
 *   https://github.com/FontoXML/fontoxml-review-reference-configuration/blob/develop/src/ui/proposal/ProposalCardContent.jsx#L76}
 *
 * @fontosdk importable
 */
declare const ReviewAnnotationAcceptProposalButton: FC<Props>;
export default ReviewAnnotationAcceptProposalButton;
