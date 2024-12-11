import { NotificationModel } from "../../business/model/notification_business_model";
import { NotificationDataModel } from "../models/notification_data_model";
import { NotificationCrudInterface } from "./notification_crud_interface";

export class NotificationSQLCrud implements NotificationCrudInterface {
    constructor(
        private notificationDataModel: NotificationDataModel
    ) {}

    create(): void {
        throw new Error("Method not implemented.");
    }

    read(userEmail: string): Promise<NotificationModel | null> {
        return this.notificationDataModel.getNotifications(userEmail);
    }

    update(): void {
        throw new Error("Method not implemented.");
    }

    delete(): void {
        throw new Error("Method not implemented.");
    }
}