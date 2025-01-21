import { businessmodel } from "../../business/model/foo";
import { businessmodelFaq } from "../../business/model/faq";
import { BusinessModelTopic } from "../../business/model/topic";
import { businessmodelQuestion } from "../../business/model/question";

export interface crudInterface {
    readFaqs(): Promise<businessmodelFaq[] | null>;
    readTopic(topic: string): Promise<BusinessModelTopic | null>;
    readQuestion(question: string | null): Promise<businessmodelQuestion | null>;
    updateQuestion(question: businessmodelQuestion | null): Promise<businessmodelQuestion | null>;
    deleteFoo(): void;
}