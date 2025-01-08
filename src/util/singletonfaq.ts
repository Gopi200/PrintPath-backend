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

    // public createFoo(fooDatabaseRow:FooData):businessmodel.Foo {
    //     let returnValue:businessmodel.Foo = new businessmodel.Foo(fooDatabaseRow.id, fooDatabaseRow.description);
    //    return returnValue;
    // }

    public createFaqs(DatabaseRows: FaqQuestionData[]): businessmodelFaq.Faq[] | null {
        let returnValueArray: businessmodelFaq.Faq[] = [];
        const accountQuestions = [];
        const projectQuestions = [];
        const purchaseQuestions = [];

        const accountAnswers = [];
        const projectAnswers = [];
        const purchaseAnswers = [];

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

        returnValueArray.push(new businessmodelFaq.Faq("Accounts", accountQuestions, accountAnswers));
        returnValueArray.push(new businessmodelFaq.Faq("Projects", projectQuestions, projectAnswers));
        returnValueArray.push(new businessmodelFaq.Faq("Purchases", purchaseQuestions, purchaseAnswers));

        return returnValueArray;
    }

    public createQuestion(DatabaseRow: businessmodelQuestion.Question[]) {
        // const question: FaqQuestionData[] = [];

        // question.push();

        // return question;
        // let returnValue: businessmodelQuestion.Question = new businessmodelQuestion.Question(DatabaseRow.name, DatabaseRow.answer, DatabaseRow.topic, DatabaseRow.name);
        const returnValue: any = [];
        // returnValue.push(new businessmodelQuestion.Question(DatabaseRow.name, DatabaseRow.answer, DatabaseRow.topic, DatabaseRow.name))

        for (let i = 0; i < DatabaseRow.length; i++) {
            returnValue.push(new businessmodelQuestion.Question(DatabaseRow[i].name, DatabaseRow[i].answer, DatabaseRow[i].topic, DatabaseRow[i].name))
        }
        return returnValue;


    }

    public createTopic(DatabaseRows: FaqQuestionData[]): BusinessModelTopic.Topic | null {
        const questions = [];
        const answers = [];
        for (let i = 0; i < DatabaseRows.length; i++) {
            questions.push(DatabaseRows[i].name);
            answers.push(DatabaseRows[i].answer)
        }
        const returnValueArray = new BusinessModelTopic.Topic(questions, answers)
        return returnValueArray
    }
}