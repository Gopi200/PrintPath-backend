import { ContactSQLCrud } from "../../data/interface/contact_sql_crud";
import { ContactPrefillModel } from "../model/contact_prefill_business_model";

export class ContactBusinessService {
    constructor(
        private contactSQLCrud: ContactSQLCrud
    ) { }

    public getPrefillData(userEmail: string): Promise<ContactPrefillModel | null> {
        return this.contactSQLCrud.read(userEmail);
    }

    public sendQuestion(
        name: string,
        email: string,
        question: string
    ): Promise<void> {
        return this.contactSQLCrud.create(name, email, question);
    }
}