import { ContactPrefillModel } from "../../business/model/contact_prefill_business_model";
import { businessmodel } from "../../business/model/foo";

export interface crudInterface {
  create(): string;
  read(id: string): Promise<businessmodel.Foo | null>;
  update(): void;
  delete(): void;
}

/**
 * Crud interface for Contact
 *
 * @author Jordy Mol
 */
export interface ContactCrudInterface {
    create(
        name: string,
        email: string,
        question: string
    ): Promise<void>;
    read(
        userEmail: string
    ): Promise<ContactPrefillModel | null>;
    update(): void;
    delete(): void;
}
