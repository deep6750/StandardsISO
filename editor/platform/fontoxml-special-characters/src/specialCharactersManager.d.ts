import Notifier from 'fontoxml-utils/src/Notifier';
import type { SpecialCharacterSetItem } from './types';
/**
 * @remarks
 * This is the class definition of a singleton. Please do not import or instantiate
 * this class directly, instead use the {@link specialCharactersManager} instance
 * directly.
 *
 * Enables registration of custom character sets to be displayed in the “Insert
 * special character” modal. Registration can be done using the addCharacterSetPath
 * method. While we also provide a method for adding a character set directly into
 * the build, addCharacterSet, adding it via a path instead excludes it from
 * building into the main.js resulting in a faster initial load.
 *
 * @fontosdk
 */
export declare class SpecialCharactersManager {
    private constructor();
    /**
     * @remarks
     * Register the specified characterSet for use by the open-special-character-dialog
     * operation under the specified name.
     *
     * @fontosdk
     *
     * @param name         -
     * @param characterSet -
     */
    addCharacterSet(name: string, characterSet: SpecialCharacterSetItem[]): void;
    /**
     * @remarks
     * Register the specified file path used to fetch the characterSet under the
     * specified name. Character sets should be placed in (a subfolder of) the assets
     * folder. An example of this would be 'assets/character-sets/characterSet.json'.
     * The character set should contain an Array of {@link SpecialCharacterSetItem} objects.
     *
     * @fontosdk
     *
     * @param name             -
     * @param characterSetPath -
     */
    addCharacterSetPath(name: string, characterSetPath: string): void;
}
/**
 * @remarks
 * Please see {@link SpecialCharactersManager | the class definition} for more information on
 * available methods and properties.
 *
 * @fontosdk importable
 * @category Managers
 */
declare const specialCharactersManager: SpecialCharactersManager;
export default specialCharactersManager;
