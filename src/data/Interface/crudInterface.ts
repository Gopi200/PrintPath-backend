import { businessmodel } from "../../business/model/foo";
import { NotificationModel } from "../../business/model/notification_business_model";
import { businessmodelFaq } from "../../business/model/faq";
import { BusinessModelTopic } from "../../business/model/topic";

export interface crudInterface {
    createFoo(): string;
    readFoo(id: string): Promise<businessmodel.Foo | null>;
    readFaqs(): Promise<businessmodelFaq.Faq[] | null>;
    readTopic(topic: string): Promise<BusinessModelTopic.Topic | null>;
    updateFoo(): void;
    deleteFoo(): void;
}

/**
 * Crud interface for notifications
 *
 * @author Jordy Mol
 */
export interface NotificationCrudInterface {
    create(): void;
    read(
        userEmail: string
    ): Promise<NotificationModel | null>;
    update(): void;
    delete(): void;
}