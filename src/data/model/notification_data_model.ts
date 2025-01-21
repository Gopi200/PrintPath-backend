import { pool } from "../../util/database";
import { NotificationsData } from "../../util/json_objects";
import { NotificationModel } from "../../business/model/notification_business_model";
import { OkPacket, RowDataPacket } from "mysql2";

/**
 * Function to create a new notification model
 *
 * @author Jordy Mol
 * @param notificationsData the data to used to create the notification model
 * @returns { NotificationModel }
 */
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

/**
 * Notification data model class
 *
 * @author Jordy Mol
 */
export class NotificationDataModel {
    /**
     * Get notifications from the database
     *
     * @author Jordy Mol
     * @param userEmail Email of the user to get the notifications from
     * @param archived Archived filter
     * @returns { Promise<NotificationModel | null> }
     */
    public async getNotifications(
        userEmail: string,
        archived: boolean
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
                    UserNotification.archived = ?
                ORDER BY
                    Notification.sentAt
                LIMIT 20
                `,
                [userEmail, archived]
            );
            return createNotificationModel(rows[0] as NotificationsData);
        } catch (err) {
            console.log(err);
        }

        return null;
    }

    /**
     * 
     * @param userEmail het emailadres van de betreffende gebruiker 
     * @returns het aantal ongelezen notificaties van de gebruiker, of NULL als er iets fout is gegaan.
     * @author Melissa
     */
    public async countNotifications(userEmail: string): Promise<number | null> {
        try {
            const [rows] = await pool.promise().execute<RowDataPacket[]>(
                `select count(*) AS amount from User_has_Notification WHERE \`read\` = "0" AND \`User_email\` = ?;`, [userEmail]);
            return rows[0].amount;
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    /**
     * @author Jordy Mol
     * @param type Read or archived status
     * @param userEmail Email from the user
     * @param notificationName Name from the notification
     * @param notificationSentAt When the notifications was sent
     * @returns { Promise<void> }
     */
    public async updateNotification(
        type: string,
        userEmail: string,
        notificationName: string,
        notificationSentAt: string
    ): Promise<void> {
        try {
            pool.promise().execute<OkPacket>(
                "UPDATE `User_has_Notification` SET `" + type + "` = true WHERE `User_email` = ? AND `Notification_name` = ? AND `Notification_sentAt` = FROM_UNIXTIME(?);",
                [userEmail, notificationName, notificationSentAt]
            );
        } catch (err) {
            console.log(err);
        }
    }
}