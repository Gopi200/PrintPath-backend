import { businessmodelFaq } from "../../business/model/faq";
import { businessmodel } from "../../business/model/foo";
import { faqData } from "../model/faq";
import { faqCrudInterface } from "./crud_interface";
import { BusinessModelTopic } from "../../business/model/topic";

export class FaqCrud implements faqCrudInterface {
  private faq!: faqData.Faq;

  public constructor() {
    this.faq = new faqData.Faq();
  }

  createFaq(): void {
    throw new Error("Method not implemented.");
  }

  public async readFaqs(): Promise<businessmodelFaq.Faq[] | null> {
    let returnValue: businessmodelFaq.Faq[] | null = null;
    returnValue = await this.faq.getFaqs().then((result) => {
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

  updateFaq(): void {
    throw new Error("Method not implemented.");
  }
  deleteFaq(): void {
    throw new Error("Method not implemented.");
  }

}