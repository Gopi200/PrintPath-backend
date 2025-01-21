import { businessmodelFaq } from "../business/model/faq";
import { businessmodel } from "../business/model/foo";
import { FaqQuestionData } from "./JSONObjects";
import { BusinessModelTopic } from "../business/model/topic"
import { businessmodelQuestion } from "../business/model/question";

export class SingletonFaq {

    private static obj: SingletonFaq | null = null;

    private constructor() {
    }

    public static initializer(): SingletonFaq {
        if (SingletonFaq.obj == null) {
            SingletonFaq.obj = new SingletonFaq();
        }
        return SingletonFaq.obj;
    }

    /**
     * verandert het resultaat van de database query in bruikbaardere JSON data
     * @param DatabaseRows het resultaat van de database query
     * @returns alle FAQ-vragen, gesorteerd op topic
     * @author Melissa Blankenburgh
     */
    public createFaqs(DatabaseRows: FaqQuestionData[]): businessmodelFaq[] | null {
        let returnValueArray: businessmodelFaq[] = [];
        const accountQuestions: string[] = [];
        const projectQuestions: string[] = [];
        const purchaseQuestions: string[] = [];

        const accountAnswers: string[] = [];
        const projectAnswers: string[] = [];
        const purchaseAnswers: string[] = [];

        for (let index = 0; index < DatabaseRows.length; index++) {
            if (DatabaseRows[index].FaqTopic_name == "Accounts") {
                accountQuestions.push(DatabaseRows[index].name);
                accountAnswers.push(DatabaseRows[index].answer);
            }
            else if (DatabaseRows[index].FaqTopic_name == "Projects") {
                projectQuestions.push(DatabaseRows[index].name);
                projectAnswers.push(DatabaseRows[index].answer);
            }
            else if (DatabaseRows[index].FaqTopic_name == "Purchases") {
                purchaseQuestions.push(DatabaseRows[index].name);
                purchaseAnswers.push(DatabaseRows[index].answer);
            }
        }

        returnValueArray.push(new businessmodelFaq("Accounts", accountQuestions, accountAnswers));
        returnValueArray.push(new businessmodelFaq("Projects", projectQuestions, projectAnswers));
        returnValueArray.push(new businessmodelFaq("Purchases", purchaseQuestions, purchaseAnswers));

        return returnValueArray;
    }

    /**
     * verander het resultaat van de sql query in bruikbare JSON data
     * @param DatabaseRow het resultaat van de sql query
     * @returns bruibare JSON data
     * @author Melissa Blankenburgh
     */
    public createQuestion(DatabaseRow: businessmodelQuestion[]) {
        const returnValue: any = [];
        /*
        Dit is in een for-loop die maar één keer draait. anders werkt hij niet
        */
        for (let i = 0; i < DatabaseRow.length; i++) {
            returnValue.push(new businessmodelQuestion(DatabaseRow[i].name, DatabaseRow[i].answer, DatabaseRow[i].topic, DatabaseRow[i].name))
        }
        return returnValue[0];


    }

    /**
     * verander het resultaat van de sql query in bruikbare JSON data
     * @param DatabaseRow het resultaat van de sql query
     * @returns bruibare JSON data
     * @author Melissa Blankenburgh
     */
    public createTopic(DatabaseRows: FaqQuestionData[]): BusinessModelTopic | null {
        const questions = [];
        const answers = [];
        for (let i = 0; i < DatabaseRows.length; i++) {
            questions.push(DatabaseRows[i].name);
            answers.push(DatabaseRows[i].answer)
        }
        const returnValueArray = new BusinessModelTopic(questions, answers)
        return returnValueArray
    }
}