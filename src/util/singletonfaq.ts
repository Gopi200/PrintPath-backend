import { businessmodelFaq } from "../business/model/faq";
import { businessmodel } from "../business/model/foo";
import { FaqQuestionData } from "./JSONObjects";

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

    public createTopic(DatabaseRows:FaqQuestionData[]):Array<string> | null {
        const topic:Array<string> = [];
        console.log(DatabaseRows)
        for (let i = 0; i < DatabaseRows.length; i++) {
            topic.push(DatabaseRows[i].name);
            
        }
        // console.log(topic)
        return topic
    }
}