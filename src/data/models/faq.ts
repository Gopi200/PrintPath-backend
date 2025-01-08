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

        // public async getFaqById(id: string): Promise<businessmodel.Faq | null> {

        //     let returnValue: businessmodel.Faq | null = null;

        //     try {
        //         const [results, _field] = await pool.promise().execute<RowDataPacket[]>("SELECT * FROM `Faq` where id = ?", [id]);
        //         returnValue = SingletonFaq.initializer().createFaq(results[0] as FaqData);
        //     } catch (error) {
        //         console.log(error);
        //     }

        //     return returnValue;
        // }


        public async getFaqs(): Promise<businessmodelFaq.Faq[] | null> {

            let returnValueArray: businessmodelFaq.Faq[] | null = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>     // pool is de verbinding met de DB , RowDataPacket is specifiek voor READ, andere functies hebben andere datatypes
                    ("SELECT name, answer, FaqTopic_name FROM `Faq` ORDER BY FaqTopic_name");
                returnValueArray = SingletonFaq.initializer().createFaqs(results as FaqQuestionData[]);     // het kan gebeuren  dat hij niets teruggeeft, dit wordt afgehandeld door andere functies in andere bestanden
            } catch (error) {
                console.log(error);
                // const error:MysqlError 
                // maak een nieuwe type MySqlError aan zodat we bij het errornummer kunnen
                //kijk ook wat een generic type precies is
            }
            return returnValueArray;
        }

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

        public async updateQuestion(questionData: any) {
            let returnValue: businessmodelQuestion.Question | null | any = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`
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