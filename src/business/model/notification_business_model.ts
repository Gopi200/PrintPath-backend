import { NotificationsData, NotificationData } from "../../util/JSONObjects";

export class NotificationModel implements NotificationsData {
    constructor(
        public notificationAmount: number,
        public notificationData: Array<NotificationData>
    ) {};
}