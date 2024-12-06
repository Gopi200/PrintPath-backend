import { pool } from "../../util/database";
import { RowDataPacket } from "mysql2";
import { businessmodelFaq } from "../../business/model/faq";
import { SingletonFaq } from "../../util/singletonfaq";
import { FaqQuestionData } from "../../util/JSONObjects";
import { BusinessModelTopic } from "../../business/model/topic";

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


        public async getFaqs(): Promise<businessmodelFaq.Faq[] | null > {

            let returnValueArray: businessmodelFaq.Faq[] | null = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>     // pool is de verbinding met de DB , RowDataPacket is specifiek voor READ, andere functies hebben andere datatypes
                ("SELECT name, topic FROM `Faq` ORDER BY topic");
                returnValueArray = SingletonFaq.initializer().createFaqs(results as FaqQuestionData[]);     // het kan gebeuren  dat hij niets teruggeeft, dit wordt afgehandeld door andere functies in andere bestanden
            } catch(error) {
                console.log(error);
                // const error:MysqlError 
                // maak een nieuwe type MySqlError aan zodat we bij het errornummer kunnen
                //kijk ook wat een generic type precies is
            }
            return returnValueArray;
        }

        public async getFaqsByTopic(topic:string): Promise <BusinessModelTopic.Topic
         | null > {
            let returnValueArray: BusinessModelTopic.Topic | null = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>
                // pak de vraag en eerste 70 karakters van het antwoord. Dit limiet heb ik ingesteld zodat de pagina overzichtelijk blijft en de vraagtegeltjes niet veel te groot worden
                ("SELECT name, LEFT (answer, 70) AS answer FROM `Faq` WHERE topic = '" + topic + "'");
                returnValueArray = SingletonFaq.initializer().createTopic(results as FaqQuestionData[])
            }catch(error){
                console.log(error)
            }

            return returnValueArray;
        }
    }
}