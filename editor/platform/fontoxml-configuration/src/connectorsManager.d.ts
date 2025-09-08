import type CmsClient from 'fontoxml-connector/src/CmsClient';
import type StandardAssetConnector from 'fontoxml-connectors-standard/src/StandardAssetConnector';
import type StandardBrowseConnector from 'fontoxml-connectors-standard/src/StandardBrowseConnector';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link connectorsManager} instance
 * directly.
 *
 * Manages the connectors and cmsClients configured for the application.
 *
 * Setting connectors and cmsClients must only be done in the configuration phase
 * of the editor, just like setting configuration in the configurationManager.
 *
 * @fontosdk
 */
export declare class ConnectorsManager {
    private constructor();
    /**
     * @remarks
     * Set the cmsClient to be used in the application by all connectors.
     *
     * @fontosdk
     *
     * @param client - The actual cmsClient instance.
     */
    setCmsClient(client: CmsClient): void;
    /**
     * @remarks
     * Retrieve the cmsClient.
     *
     * @fontosdk
     *
     * @returns The cmsClient.
     */
    getCmsClient(): CmsClient;
    /**
     * @remarks
     * Set a connector instance for the asset connector.
     *
     * @fontosdk
     *
     * @param key       - The key identifying the connector.
     * @param connector - The connector instance.
     */
    setConnector(key: 'asset-connector', connector: StandardAssetConnector): void;
    /**
     * @remarks
     * Set a connector instance for the browse connector.
     *
     * @fontosdk
     *
     * @param key       - The key identifying the connector.
     * @param connector - The connector instance.
     */
    setConnector(key: 'browse-connector', connector: StandardBrowseConnector): void;
    /**
     * @remarks
     * Retrieves the asset connector instance.
     *
     * @fontosdk
     *
     * @param key - The key identifying the connector to get.
     *
     * @returns The asset connector instance.
     */
    getConnector(key: 'asset-connector'): StandardAssetConnector;
    /**
     * @remarks
     * Retrieves the browse connector instance.
     *
     * @fontosdk
     *
     * @param key - The key identifying the connector to get.
     *
     * @returns The browse connector instance.
     */
    getConnector(key: 'browse-connector'): StandardBrowseConnector;
}
/**
 * @remarks
 * Manages the connectors and cmsClients configured for the application.
 *
 * Setting connectors and cmsClients must only be done in the configuration phase
 * of the editor, just like setting configuration in the configurationManager.
 *
 * Please see {@link ConnectorsManager | the class definition} for more information on
 * available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const connectorsManager: ConnectorsManager;
export default connectorsManager;
