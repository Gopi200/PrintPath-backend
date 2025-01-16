import { faqCrudInterface } from "../../data/interface/crud_interface";
import { businessmodelFaq } from "../model/faq";
import { BusinessModelTopic } from "../../business/model/topic";

export namespace businessFaq {

    export class ServiceFaq {


        public constructor(private mysqlCrudInterface: faqCrudInterface) {

        }

        /**
         * Function for getting Foo object by id
         * @param id, string is Id of Foo object
         * @returns null if no Foo is found else Foo (business model) object.
         */

        public async getFaqs(): Promise<businessmodelFaq.Faq[] | null> {
            let result: businessmodelFaq.Faq[] | null =
                await this.mysqlCrudInterface.readFaqs().then((Faqs: businessmodelFaq.Faq[] | null) => {
                    return Faqs;
                });
            return result;
        }

        public async getFaqsByTopic(topic: string) {
            let result: BusinessModelTopic.Topic | null =
                await this.mysqlCrudInterface.readTopic(topic).then((Faqs: BusinessModelTopic.Topic | null) => {
                    return Faqs;
                })
            return result;
        }

    }
}