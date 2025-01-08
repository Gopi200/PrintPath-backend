import { businessmodel } from "../../business/model/foo";
import { businessmodelFaq } from "../../business/model/faq";
import { BusinessModelTopic } from "../../business/model/topic";
import { businessmodelQuestion } from "../../business/model/question";

export interface crudInterface {
    createFoo(): string;
    readFoo(id: string): Promise<businessmodel.Foo | null>;
    readFaqs(): Promise<businessmodelFaq.Faq[] | null>;
    readTopic(topic: string): Promise<BusinessModelTopic.Topic | null>;
    readQuestion(question: string | null): Promise<businessmodelQuestion.Question | null>;
    updateQuestion(question: businessmodelQuestion.Question | null): Promise<businessmodelQuestion.Question | null>;
    deleteFoo(): void;
}