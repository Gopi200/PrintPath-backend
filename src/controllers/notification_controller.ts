import { Request, Response } from "express";
import { NotificationBusinessService } from "../business/service/notification_business_service";
import { NotificationModel } from "../business/model/notification_business_model";
import { log } from "console";

export class NotificationController {
    constructor(
        private notificationBusinessService: NotificationBusinessService
    ) {}

    async getNotifications(req: Request, res: Response) {
        //TODO: Get email from logged in user
        const notificationData: NotificationModel | null = await this.notificationBusinessService.getNotifications('jordy.mol2@hva.nl');

        if (notificationData === null) {
            res.sendStatus(404);
        } else {
            res.status(200).json(notificationData);
        }
    }
}