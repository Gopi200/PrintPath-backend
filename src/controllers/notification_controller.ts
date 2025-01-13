import { Request, Response } from "express";
import { NotificationBusinessService } from "../business/service/notification_business_service";
import { NotificationModel } from "../business/model/notification_business_model";

export class NotificationController {
    constructor(
        private notificationBusinessService: NotificationBusinessService
    ) { }

    async getNotifications(req: Request, res: Response) {
        //TODO: Get email from logged in user
        const notificationData: NotificationModel | null = await this.notificationBusinessService.getNotifications('jordy.mol2@hva.nl');

        if (notificationData === null) {
            res.sendStatus(404);
        } else {
            res.status(200).json(notificationData);
        }
    }

    async countNotifications(req: Request, res: Response) {
        const notificationData: NotificationModel | null = await this.notificationBusinessService.getNotifications('jordy.mol2@hva.nl'); // Dit moet dynamisch gemaakt worden

        if (notificationData === null) {
            res.sendStatus(404);
        } else {
            res.status(200).json(notificationData.notificationAmount);
            // De bestaande functie telt al alle niet-gearchiveerde notificaties. Ik pak dit stukje data uit de bestaande query om tijd te besparen, tijd die we hard nodig hebben. -Melissa
        }
    }
}