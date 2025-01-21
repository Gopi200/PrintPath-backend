import { ContactPrefillData } from "../../util/json_objects";

/**
 * Business model for the contact prefill
 *
 * @author Jordy Mol
 * @implements { ContactPrefillData }
 */
export class ContactPrefillModel implements ContactPrefillData {
    /**
     * Creates an object of the contact prefill business model class
     *
     * @author Jordy Mol
     * @param name Name from the user
     * @param email Email from the user
     */
    constructor(
        public name: string,
        public email: string
    ) { };
}