import { businessmodelFaq } from "../../business/model/faq";
import { faqData } from "../model/faq";
import { faqCrudInterface } from "./crud_interface";
import { BusinessModelTopic } from "../../business/model/topic";
import { businessmodelQuestion } from "../../business/model/question";

export class FaqCrud implements faqCrudInterface {
  private faq!: faqData;

  public constructor() {
    this.faq = new faqData();
  }
  readQuestion(question: string): Promise<businessmodelQuestion | null> {
    throw new Error("Method not implemented.");
  }
  updateQuestion(question: any): Promise<businessmodelQuestion | null> {
    throw new Error("Method not implemented.");
  }

  createFaq(): void {
    throw new Error("Method not implemented.");
  }

  public async readFaqs(): Promise<businessmodelFaq[] | null> {
    let returnValue: businessmodelFaq[] | null = null;
    returnValue = await this.faq.getFaqs().then((result) => {
      return result;
    })

    return returnValue;

  }

  public async readTopic(topic: string): Promise<BusinessModelTopic | null> {
    let returnValue: BusinessModelTopic | null = null;
    returnValue = await this.faq.getFaqsByTopic(topic).then((result) => {
      return result;
    })
    return returnValue;
  }

  updateFaq(): void {
    throw new Error("Method not implemented.");
  }
  deleteFaq(): void {
    throw new Error("Method not implemented.");
  }

}