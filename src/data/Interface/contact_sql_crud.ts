import { ContactPrefillModel } from "../../business/model/contact_prefill_business_model";
import { ContactDataModel } from "../models/contact_data_model";
import { ContactCrudInterface } from "./contact_crud_interface";

export class ContactSQLCrud implements ContactCrudInterface {
    constructor(
        private contactDataModel: ContactDataModel
    ) {}

    create(
        name: string,
        email: string,
        question: string
    ): Promise<void> {
        return this.contactDataModel.sendQuestion(name, email, question);
    }

    read(userEmail: string): Promise<ContactPrefillModel | null> {
        return this.contactDataModel.getPrefillData(userEmail);
    }

    update(): void {
        throw new Error("Method not implemented.");
    }

    delete(): void {
        throw new Error("Method not implemented.");
    }
}
