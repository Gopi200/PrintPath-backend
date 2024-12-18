import { pool } from "../../util/database";
import { NotificationsData } from "../../util/JSONObjects";
import { NotificationModel } from "../../business/model/notification_business_model";
import { RowDataPacket } from "mysql2";

function createNotificationModel(notificationsData: NotificationsData): NotificationModel {
    if (notificationsData.notificationData === null) {
        notificationsData.notificationData = [];
    }

    notificationsData.notificationData.map((notificationData) => {
        notificationData.sentAt = +notificationData.sentAt;
    });

    return new NotificationModel(
        notificationsData.notificationAmount,
        notificationsData.notificationData
    );
}

export class NotificationDataModel {
    public async getNotifications(
        userEmail: string
    ): Promise<NotificationModel | null> {
        try {
            const [rows] = await pool.promise().execute<RowDataPacket[]>(
                `
                SELECT
                    COUNT(*) as notificationAmount,
                    (SELECT
                        JSON_ARRAYAGG(JSON_OBJECT(
                            'name', Notification.name,
                            'link', Notification.link,
                            'description', Notification.description,
                            'sentAt', UNIX_TIMESTAMP(Notification.sentAt),
                            'read', UserNotification.read,
                            'archived', UserNotification.archived
                        ))
                    ) AS notificationData
                FROM
                    User_has_Notification UserNotification
                INNER JOIN
                    Notification
                    ON UserNotification.Notification_name = Notification.name
                    AND
                    UserNotification.Notification_sentAt = Notification.sentAt
                INNER JOIN
                    User
                    ON UserNotification.User_email = User.email
                WHERE
                    User.email = ?
                    AND
                    UserNotification.archived = false
                ORDER BY
                    Notification.sentAt
                LIMIT 20
                `,
                [userEmail]
            );
            return createNotificationModel(rows[0] as NotificationsData);
        } catch (err) {
            console.log(err);
        }

        return null;
    }
}