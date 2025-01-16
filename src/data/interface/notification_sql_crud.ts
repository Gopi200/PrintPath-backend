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