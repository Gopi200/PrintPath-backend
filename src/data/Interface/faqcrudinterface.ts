import { businessmodelFaq } from "../../business/model/faq";
import { businessmodel } from "../../business/model/foo";
import { mysqlData } from "../models/foo";
import { faqData } from "../models/faq";
import { crudInterface } from "./faqInterface";
import { BusinessModelTopic } from "../../business/model/topic";
import { businessmodelQuestion } from "../../business/model/question";

export class MysqlCrudInterface implements crudInterface {

    private foo!: mysqlData.Foo;
    private faq!: faqData;

    public constructor() {
        this.foo = new mysqlData.Foo();
        this.faq = new faqData();
    }

    /**
     * vraagt aan de dataModel om alle vragen op te vragen
     * @returns alle FAQ-vragen
     * @author Melissa Blankenburgh
     */
    public async readFaqs(): Promise<businessmodelFaq[] | null> {
        let returnValue: businessmodelFaq[] | null = null;
        returnValue = await this.faq.getFaqs().then((result) => {
            return result;
        })

        return returnValue;

    }

    /**
     * vraagt aan de dataModel de data van een vraag op te vragen
     * @param question de vraag waarvan we vragen om de data ervan op te vragen
     * @returns de opgevraagde vraag
     * @author Melissa Blankenburgh
     */
    public async readQuestion(question: string): Promise<businessmodelQuestion | null> {
        let returnValue: businessmodelQuestion | null = null;
        returnValue = await this.faq.getQuestionById(question).then((result) => {
            return result;
        })
        return returnValue;
    }

    /**
     * vraagt aan de dataModel om een faq-vraag aan te passen
     * @param question de vraag die aangepast moet worden
     * @returns het signaal dat alles goed is gegaan
     * @author Melissa Blankenburgh
     */
    public async updateQuestion(question: any): Promise<businessmodelQuestion | null> {
        let returnValue: businessmodelQuestion | null = null;
        returnValue = await this.faq.updateQuestion(question).then((result) => {
            return result;

        })
        return returnValue;
    }

    /**
     * vraagt aan de DataModel om alle vragen binnen een topic op te vragen
     * @param topic De topic waarvan we vragen om alle vragen op te vragen
     * @returns All vragen waarvan we hebben gevraagd om ze op te vragen
     * @author Melissa Blankenburgh
     */
    public async readTopic(topic: string): Promise<BusinessModelTopic | null> {
        let returnValue: BusinessModelTopic | null = null;
        returnValue = await this.faq.getFaqsByTopic(topic).then((result) => {
            return result;
        })
        return returnValue;
    }


    updateFoo(): void {
        throw new Error("Method not implemented.");
    }
    deleteFoo(): void {
        throw new Error("Method not implemented.");
    }

}