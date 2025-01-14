import { businessmodelFaq } from "../business/model/faq";
import { businessmodel } from "../business/model/foo";
import { FaqQuestionData } from "./JSONObjects";
import { BusinessModelTopic } from "../business/model/topic"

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

    public createFaqs(DatabaseRows:FaqQuestionData[]):businessmodelFaq.Faq[] | null {
        let returnValueArray:businessmodelFaq.Faq[] = [];
        const accounts = [];
        const projects = [];
        const purchases = [];

        for (let index = 0; index < DatabaseRows.length; index++) {
            if(DatabaseRows[index].topic == "Accounts") {
                accounts.push(DatabaseRows[index].name);
            }
            else if(DatabaseRows[index].topic == "Projects") {
                projects.push(DatabaseRows[index].name);
            }
            else if(DatabaseRows[index].topic == "Purchases") {
                purchases.push(DatabaseRows[index].name);
            }
        }
        
        returnValueArray.push(new businessmodelFaq.Faq("Accounts", accounts));
        returnValueArray.push(new businessmodelFaq.Faq("Projects", projects));
        returnValueArray.push(new businessmodelFaq.Faq("Purchases", purchases));

        return returnValueArray;
    }

    public createTopic(DatabaseRows:FaqQuestionData[]):BusinessModelTopic.Topic | null {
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