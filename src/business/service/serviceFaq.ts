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

        /**
         * vraagt aan de crudInterface om een specifieke vraag op te vragen
         * @param question de vraag die opgevraagd moet worden
         * @returns de data van de opgevraagde vraag
         */
        public async getQuestionById(question: string) {
            let result: businessmodelQuestion.Question | null =
                await this.mysqlCrudInterface.readQuestion(question).then((Faqs: businessmodelQuestion.Question | null) => {
                    return Faqs;
                })
            return result;
        }

        /**
         * vraagt aan de crudInterface om een specifieke vraag aan te passen
         * @param question de vraag die aangepast moet worden
         * @returns het signaal dat alles goed is gegaan
         */
        public async editQuestion(question: businessmodelQuestion.Question) {
            let result: businessmodelQuestion.Question | null =
                await this.mysqlCrudInterface.updateQuestion(question).then((question: businessmodelQuestion.Question | null) => {
                    return question;
                })
            console.log(result);
            return result;

        }

        /**
         * vraagt aan de crudInterface om binnen één topic alle vragen op te vragen
         * @param topic de topic waarbinnen we vragen om alle vragen op te vragen
         * @returns De vragen waarven we hebben gevraagd om ze op te vragen
         */
        public async getFaqsByTopic(topic: string) {
            let result: BusinessModelTopic.Topic | null =
                await this.mysqlCrudInterface.readTopic(topic).then((Faqs: BusinessModelTopic.Topic | null) => {
                    return Faqs;
                })
            return result;
        }

    }
}