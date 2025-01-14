import { businessmodel } from "../../business/model/foo";
import { NotificationModel } from "../../business/model/notification_business_model";

export interface crudInterface {
    createFoo(): string;
    readFoo(id:string):Promise<businessmodel.Foo | null>;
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
        userEmail: string,
        archived: boolean
    ): Promise<NotificationModel | null>;
    update(
        type: string,
        userEmail: string,
        notificationName: string,
        notificationSentAt: string
    ): Promise<void>;
    delete(): void;
}