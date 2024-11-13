import { pool } from "../../util/database";
import { RowDataPacket } from "mysql2";
import { businessmodelFaq } from "../../business/model/faq";
import { SingletonFaq } from "../../util/singletonfaq";
import { FaqQuestionData } from "../../util/JSONObjects";

export namespace faqData {

    export class Faq {

        constructor() {

        }

        // public async getFooById(id: string): Promise<businessmodel.Foo | null> {

        //     let returnValue: businessmodel.Foo | null = null;

        //     try {
        //         const [results, _field] = await pool.promise().execute<RowDataPacket[]>("SELECT * FROM `Foo` where id = ?", [id]);
        //         returnValue = SingletonFoo.initializer().createFoo(results[0] as FooData);
        //     } catch (error) {
        //         console.log(error);
        //     }

        //     return returnValue;
        // }


        public async getFaqs(): Promise<businessmodelFaq.Faq[] | null > {

            let returnValueArray: businessmodelFaq.Faq[] | null = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>
                ("SELECT name, topic FROM `Faq` ORDER BY topic");
                returnValueArray = SingletonFaq.initializer().createFaqs(results as FaqQuestionData[]);
            } catch(error) {

            }
            return returnValueArray;
        }
    }
}