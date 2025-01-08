import { crudInterface } from "../../data/Interface/crudInterface";
import { businessmodelFaq } from "../model/faq";
import { BusinessModelTopic } from "../../business/model/topic";
import { businessmodelQuestion } from "../model/question";

export namespace businessFaq {

    export class ServiceFaq {


        public constructor(private mysqlCrudInterface: crudInterface) {

        }

        /**
         * Function for getting Foo object by id
         * @param id, string is Id of Foo object
         * @returns null if no Foo is found else Foo (business model) object.
         */

        public async getFaqs(): Promise<businessmodelFaq.Faq[] | null> {
            let result: businessmodelFaq.Faq[] | null = // dit kan ook allemaal const zijn
                await this.mysqlCrudInterface.readFaqs().then((Faqs: businessmodelFaq.Faq[] | null) => {   //roep de readfaqs() functie aan en wacht op het resultaat. geef daarna de response terug in deze anonymous function
                    return Faqs;
                });// hier zou ik een try/catch moeten doen om een nette error terug te geven
            return result; // geeft result terug
            //
        }

        public async getQuestionById(question: string) {
            let result: businessmodelQuestion.Question | null =
                await this.mysqlCrudInterface.readQuestion(question).then((Faqs: businessmodelQuestion.Question | null) => {
                    return Faqs;
                })
            return result;
        }

        public async editQuestion(question: businessmodelQuestion.Question) {
            let result: businessmodelQuestion.Question | null =
                await this.mysqlCrudInterface.updateQuestion(question).then((question: businessmodelQuestion.Question | null) => {
                    return question;
                })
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