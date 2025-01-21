import { ContactSQLCrud } from "../../data/interface/contact_sql_crud";
import { ContactPrefillModel } from "../model/contact_prefill_business_model";

/**
 * Business service for contact
 *
 * @author Jordy Mol
 */
export class ContactBusinessService {
    /**
     * Creates an object of the contact business service class
     *
     * @author Jordy Mol
     * @param contactSQLCrud  An object of the contact sql crud class
     */
    constructor(
        private contactSQLCrud: ContactSQLCrud
    ) { }

    /**
     * Get prefill data for the user from the contact sql crud object
     *
     * @author Jordy Mol
     * @param userEmail Email of the user
     * @returns { Promise<ContactPrefillModel | null> }
     */
    public getPrefillData(userEmail: string): Promise<ContactPrefillModel | null> {
        return this.contactSQLCrud.read(userEmail);
    }

    /**
     * Send a question with the contact sql crud object
     *
     * @param name Name of the user
     * @param email Email of the user
     * @param question Question of the user
     * @returns { Promise<void> }
     */
    public sendQuestion(
        name: string,
        email: string,
        question: string
    ): Promise<void> {
        return this.contactSQLCrud.create(name, email, question);
    }
}