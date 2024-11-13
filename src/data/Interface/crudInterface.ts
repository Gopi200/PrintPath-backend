import { businessmodel } from "../../business/model/foo";
import { businessmodelFaq } from "../../business/model/faq";

export interface crudInterface {
    createFoo(): string;
    readFoo(id:string):Promise<businessmodel.Foo | null>;
    readFaqs():Promise<businessmodelFaq.Faq[] | null>
    updateFoo(): void;
    deleteFoo(): void;
}