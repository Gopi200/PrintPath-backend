import { pool } from "../../util/database";
import { RowDataPacket } from "mysql2";
import { businessmodelFaq } from "../../business/model/faq";
import { SingletonFaq } from "../../util/singletonfaq";
import { FaqQuestionData } from "../../util/JSONObjects";
import { BusinessModelTopic } from "../../business/model/topic";
import { businessmodelQuestion } from "../../business/model/question";

export namespace faqData {

    export class Faq {

        constructor() {

        }

        /**
         * de functie die de FAQ-vragen daadwerkelijk ophaalt
         * @returns de Faq-vragen die opgehaald moesten worden
         * @author Melissa Blankenburgh
         */
        public async getFaqs(): Promise<businessmodelFaq.Faq[] | null> {

            let returnValueArray: businessmodelFaq.Faq[] | null = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>     // pool is de verbinding met de DB
                    ("SELECT name, answer, FaqTopic_name FROM `Faq` ORDER BY FaqTopic_name");
                returnValueArray = SingletonFaq.initializer().createFaqs(results as FaqQuestionData[]);     // het kan gebeuren  dat hij niets teruggeeft, dit wordt afgehandeld door andere functies in andere bestanden
            } catch (error) {
                console.log(error);
            }
            return returnValueArray;
        }

        /**
         * De functie die daadwerkelijk de specifieke vraag ophaalt
         * @param question De vraag waarvan de data opgehaald moet worden
         * @returns De complete data van die vraag
         * @author Melissa Blankenburgh
         */
        public async getQuestionById(question: string): Promise<businessmodelQuestion.Question | null> {
            let returnValueArray: businessmodelQuestion.Question | null = null;

            try {
                const [result, _field] = await pool.promise().execute<RowDataPacket[]>
                    (`SELECT name, answer, FaqTopic_name AS topic FROM Faq WHERE name = "${question}";`);
                returnValueArray = SingletonFaq.initializer().createQuestion(result as any);
            } catch (error) {
                console.log(error)
            }

            return returnValueArray;
        }

        /**
         * De functie die daadwerkelijk een faq-vraag aanpast
         * @param questionData de data van de vraag die aangepast moet worden
         * @returns het signaal dat het is gelukt om de vraag aan te passen
         * @author Melissa Blankenburgh
         */
        public async updateQuestion(questionData: any) {
            let returnValue: businessmodelQuestion.Question | null | any = null;

            try {
                const [results, _field] = await pool.promise().execute(`
                    update Faq SET name = '${questionData.name}',
                    answer = '${questionData.answer}', 
                    FaqTopic_name = '${questionData.topic}' 
                    WHERE name = '${questionData.id}';`)
                returnValue = results;
            } catch (error) {
                console.log(error);
            }

            // console.log(returnValue);
            return returnValue;
        }

        /**
         * de functie die daadwerkelijk alle vragen binnen een topic ophaalt
         * @param topic de topic waarbinnen we zoeken
         * @returns alle vragen en bijbehorende antwoorden binnen een topic
         * @author Melissa Blankenburgh
         */
        public async getFaqsByTopic(topic: string): Promise<BusinessModelTopic.Topic | null> {
            let returnValueArray: BusinessModelTopic.Topic | null = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>
                    ("SELECT name, answer AS answer FROM `Faq` WHERE FaqTopic_name = '" + topic + "'");
                returnValueArray = SingletonFaq.initializer().createTopic(results as FaqQuestionData[])
            } catch (error) {
                console.log(error)
            }

            return returnValueArray;
        }
    }
}