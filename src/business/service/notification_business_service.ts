import { NotificationSQLCrud } from "../../data/interface/notification_sql_crud";
import { NotificationModel } from "../model/notification_business_model";

/**
 * Business service for the notifications
 *
 * @author Jordy Mol
 */
export class NotificationBusinessService {
    /**
     * Creates an object of the comment reply business service class
     *
     * @author Jordy Mol
     * @param notificationSQLCrud An object of the notifications sql crud class
     */
    constructor(
        private notificationSQLCrud: NotificationSQLCrud
    ) { }

    /**
     * Get notifications for the user from the notifications sql crud object
     *
     * @author Jordy Mol
     * @param userEmail
     * @returns { Promise<NotificationModel | null> }
     */
    public getNotifications(userEmail: string): Promise<NotificationModel | null> {
        return this.notificationSQLCrud.read(userEmail);
    }
}