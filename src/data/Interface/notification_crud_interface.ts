import { NotificationModel } from "../../business/model/notification_business_model";

export interface NotificationCrudInterface {
    create(): void;
    read(
        userEmail: string
    ): Promise<NotificationModel | null>;
    update(): void;
    delete(): void;
}