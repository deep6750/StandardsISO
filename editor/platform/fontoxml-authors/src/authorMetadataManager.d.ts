/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link authorMetadataManager} instance
 * directly. Provides access to the information about the current author, as
 * provided by the CMS.
 *
 * @fontosdk
 */
declare class AuthorMetadataManager {
    private constructor();
    /**
     * @remarks
     * Returns an object containing information about the current author. The object
     * contains an id property with the author ID specified by the CMS. The data
     * property contains any other information about the author provided by the CMS,
     * including (but not limited to) displayName and roleId.
     *
     * @fontosdk
     */
    getCurrentAuthor(): {
        /**
         * @fontosdk
         */
        id: string;
        /**
         * @fontosdk
         */
        displayName?: string;
        /**
         * @fontosdk
         */
        roleId?: string;
        /**
         * @fontosdk
         */
        [key: string]: any;
    };
}
/**
 * @remarks
 * Please see {@link AuthorMetadataManager | the class definition} for more
 * information on available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const authorMetadataManager: AuthorMetadataManager;
export default authorMetadataManager;
