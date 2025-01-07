import { ContactPrefillModel } from "../../business/model/contact_prefill_business_model";

export interface ContactCrudInterface {
    create(): void;
    read(
        userEmail: string
    ): Promise<ContactPrefillModel | null>;
    update(): void;
    delete(): void;
}