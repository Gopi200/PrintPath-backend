import { ContactPrefillModel } from "../../business/model/contact_prefill_business_model";
import { ContactDataModel } from "../model/contact_data_model";
import { ContactCrudInterface } from "./crud_interface";

/**
 * The contact sql crud class
 *
 * @author Jordy Mol
 * @implements { ContactCrudInterface }
 */
export class ContactSQLCrud implements ContactCrudInterface {
    constructor(
        private contactDataModel: ContactDataModel
    ) { }

    /**
     * Function to create a new question
     *
     * @author Jordy Mol
     * @param name Name of the person
     * @param email Email of the person
     * @param question Question of the person
     * @returns { Promise<void> }
     */
    create(
        name: string,
        email: string,
        question: string
    ): Promise<void> {
        return this.contactDataModel.sendQuestion(name, email, question);
    }

    /**
     * Function to get the prefill data for the question form
     *
     * @author Jordy Mol
     * @param userEmail Email of the user
     * @returns { Promise<ContactPrefillModel | null> }
     */
    read(userEmail: string): Promise<ContactPrefillModel | null> {
        return this.contactDataModel.getPrefillData(userEmail);
    }

    /**
     * @author Jordy Mol
     * @returns { void }
     */
    update(): void {
        throw new Error("Method not implemented.");
    }

    /**
     * @author Jordy Mol
     * @returns { void }
     */
    delete(): void {
        throw new Error("Method not implemented.");
    }
}
