import { NotificationModel } from "../../business/model/notification_business_model";
import { NotificationDataModel } from "../model/notification_data_model";
import { NotificationCrudInterface } from "./crud_interface";

/**
 * @author Jordy Mol
 * @implements { NotificationCrudInterface }
 */
export class NotificationSQLCrud implements NotificationCrudInterface {
    constructor(
        private notificationDataModel: NotificationDataModel
    ) { }

    /**
     * @author Jordy Mol
     * @returns { void }
     */
    create(): void {
        throw new Error("Method not implemented.");
    }

    /**
     * Get the notifications for the user
     *
     * @author Jordy Mol
     * @param userEmail Email of the user
     * @param archived Archived filter
     * @returns { Promise<NotificationModel | null> }
     */
    read(userEmail: string, archived: boolean): Promise<NotificationModel | null> {
        return this.notificationDataModel.getNotifications(userEmail, archived);
    }

    /**
     * vraagt aan de dataModel om alle notificaties van een specifieke gebruiker te tellen
     * @param userEmail Het emailadres van de betreffende gebruiker 
     * @returns het aantal ongelezen notificaties, of NULL als er iets fout is gegaan
     * @author Melissa
     */
    count(userEmail: string): Promise<number | null> {
        const result = this.notificationDataModel.countNotifications(userEmail);
        return result;

    }

    /**
     * @author Jordy Mol
     * @param type Read or archived status
     * @param userEmail Email from the user
     * @param notificationName Name from the notification
     * @param notificationSentAt When the notifications was sent
     * @returns { Promise<void> }
     */
    update(
        type: string,
        userEmail: string,
        notificationName: string,
        notificationSentAt: string
    ): Promise<void> {
        return this.notificationDataModel.updateNotification(type, userEmail, notificationName, notificationSentAt);
    }

    /**
     * @author Jordy Mol
     * @returns { void }
     */
    delete(): void {
        throw new Error("Method not implemented.");
    }
}