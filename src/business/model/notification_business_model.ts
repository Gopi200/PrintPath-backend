import { NotificationsData, NotificationData } from "../../util/json_objects";

/**
 * Business model for the notifications, contains the notification amount and the notifications
 * @author Jordy Mol
 * @implements { NotificationsData }
 */
export class NotificationModel implements NotificationsData {
    /**
     * Creates an object of the notification business model class
     *
     * @author Jordy Mol
     * @param notificationAmount Amount of notifications for the user
     * @param notificationData Array of notifications
     */
    constructor(
        public notificationAmount: number,
        public notificationData: Array<NotificationData>
    ) { };
}