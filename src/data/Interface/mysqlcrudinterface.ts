import { businessmodelFaq } from "../../business/model/faq";
import { businessmodel } from "../../business/model/foo";
import { mysqlData } from "../models/foo";
import { faqData } from "../models/faq";
import { crudInterface } from "./crudInterface";
import { BusinessModelTopic } from "../../business/model/topic";
import { businessmodelQuestion } from "../../business/model/question";

export class MysqlCrudInterface implements crudInterface {

    private foo!: mysqlData.Foo;
    private faq!: faqData.Faq;

    public constructor() {
        this.foo = new mysqlData.Foo();
        this.faq = new faqData.Faq();
    }
    createFoo(): string {
        throw new Error("Method not implemented.");
    }

    /**
     * 
     * @param id 
     * @returns 
     */
    public async readFoo(id: string): Promise<businessmodel.Foo | null> {
        let returnValue: businessmodel.Foo | null = null;
        returnValue = await this.foo.getFooById(id).then((result) => {
            return result;
        });
        return returnValue;
    }

    public async readFaqs(): Promise<businessmodelFaq.Faq[] | null> {
        let returnValue: businessmodelFaq.Faq[] | null = null;
        returnValue = await this.faq.getFaqs().then((result) => {
            return result;
        })

        return returnValue;

    }

    public async readQuestion(question: string): Promise<businessmodelQuestion.Question | null> {
        let returnValue: businessmodelQuestion.Question | null = null;
        returnValue = await this.faq.getQuestionById(question).then((result) => {
            return result;
        })
        return returnValue;
    }

    public async updateQuestion(question: any): Promise<businessmodelQuestion.Question | null> {
        let returnValue: businessmodelQuestion.Question | null = null;
        returnValue = await this.faq.updateQuestion(question).then((result) => {
            return result;

        })
        return returnValue;
    }

    public async readTopic(topic: string): Promise<BusinessModelTopic.Topic | null> {
        let returnValue: BusinessModelTopic.Topic | null = null;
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