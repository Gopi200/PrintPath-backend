import { NotificationSQLCrud } from "../../data/Interface/notification_sql_crud";
import { NotificationModel } from "../model/notification_business_model";

export class NotificationBusinessService {
    constructor (
        private notificationSQLCrud: NotificationSQLCrud
    ) {}

    public getNotifications(userEmail: string): Promise<NotificationModel | null> {
        return this.notificationSQLCrud.read(userEmail);
    }
}