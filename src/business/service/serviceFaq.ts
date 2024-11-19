import { crudInterface } from "../../data/Interface/crudInterface";
import { businessmodelFaq } from "../model/faq";

export namespace businessFaq {

    export class ServiceFaq {
        
        
        public constructor(private mysqlCrudInterface:crudInterface) {

        }
        
        /**
         * Function for getting Foo object by id
         * @param id, string is Id of Foo object
         * @returns null if no Foo is found else Foo (business model) object.
         */

        public async getFaqs():Promise<businessmodelFaq.Faq[] | null> {
            let result: businessmodelFaq.Faq[] | null = 
            await this.mysqlCrudInterface.readFaqs().then((Faqs:businessmodelFaq.Faq[] | null)=>{
                return Faqs;
            });
            return result;
        }

        public async getFaqsByTopic(topic:string){
            let result: Array<string> | null =
            await this.mysqlCrudInterface.readTopic(topic).then((Faqs:Array<string> | null)=>{
                return Faqs;
            })
            return result;
        }

    }
}