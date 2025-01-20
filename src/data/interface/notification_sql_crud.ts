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
     * @param userEmail Email of the user
     * @author Jordy Mol
     * @returns { Promise<NotificationModel | null> }
     */
    read(userEmail: string): Promise<NotificationModel | null> {
        return this.notificationDataModel.getNotifications(userEmail);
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
     * @returns { void }
     */
    update(): void {
        throw new Error("Method not implemented.");
    }

    /**
     * @author Jordy Mol
     * @returns { void }
     */
    delete(): void {
        throw new Error("Method not implemented.");
    }
}