import { NotificationSQLCrud } from "../../data/Interface/notification_sql_crud";
import { NotificationModel } from "../model/notification_business_model";

/**
 * Business service for the notifications
 *
 * @author Jordy Mol
 */
export class NotificationBusinessService {
    /**
     * Creates an object of the notification business service class
     *
     * @author Jordy Mol
     * @param notificationSQLCrud An object of the notifications sql crud class
     */
    constructor (
        private notificationSQLCrud: NotificationSQLCrud
    ) {}

    /**
     * Get notifications for the user from the notifications sql crud object
     *
     * @author Jordy Mol
     * @param userEmail Email of the user
     * @param archived Archived filter
     * @returns { Promise<NotificationModel | null> }
     */
    public getNotifications(userEmail: string, archived: boolean): Promise<NotificationModel | null> {
        return this.notificationSQLCrud.read(userEmail, archived);
    }

    /**
     * Update notification status
     *
     * @author Jordy Mol
     * @param type Read or archived status
     * @param userEmail Email from the user
     * @param notificationName Name from the notification
     * @param notificationSentAt When the notifications was sent
     * @returns { Promise<void> }
     */
    public updateNotification(
        type: string,
        userEmail: string,
        notificationName: string,
        notificationSentAt: string
    ): Promise<void> {
        return this.notificationSQLCrud.update(type, userEmail, notificationName, notificationSentAt);
    }
}