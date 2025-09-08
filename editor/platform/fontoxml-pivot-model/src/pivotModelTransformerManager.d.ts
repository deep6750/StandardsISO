import type { SxModule } from 'fontoxml-modular-schema-experience/src/sxManager';
import type { XPathQuery } from 'fontoxml-selectors/src/types';
import type { PivotModelTransformerConfig } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link pivotModelTransformerManager}
 * instance directly.
 *
 * The pivot model manager manages transformers which translates between DOM
 * structures and pivot models.
 *
 * Currently, this is used for pasting HTML to Fonto.
 *
 * @fontosdk
 */
declare class PivotModelTransformerManager {
    private constructor();
    /**
     * @remarks
     * Register a part of the transformerConfiguration
     *
     * @fontosdk
     *
     * @param sxModule          -
     * @param transformerConfig -
     */
    registerTransformers(sxModule: SxModule, transformerConfig: PivotModelTransformerConfig[]): void;
    /**
     * @remarks
     * Register a contextual transformer.
     *
     * Contextual transformers can be used to influence import behavior on certain
     * positions by only registering them of the import position matches with a certain
     * selector.
     *
     * @fontosdk
     *
     * @param sxModule          -
     * @param selector          - Should be of the form `ancestor::xxx` if the transformer should only be
     *                            triggered in the import position is under an `xxx` element.
     * @param transformerConfig -
     */
    registerContextualTransformer(sxModule: SxModule, selector: XPathQuery, transformerConfig: PivotModelTransformerConfig): void;
}
/**
 * @remarks
 * The pivot model manager manages transformers which translates between DOM
 * structures and pivot models.
 *
 * Currently, this is used for pasting HTML to Fonto.
 *
 * Please see {@link PivotModelTransformerManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const pivotModelTransformerManager: PivotModelTransformerManager;
export default pivotModelTransformerManager;
