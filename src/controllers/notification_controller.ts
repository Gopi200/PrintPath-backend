import { Request, Response } from "express";
import { NotificationBusinessService } from "../business/service/notification_business_service";
import { NotificationModel } from "../business/model/notification_business_model";

/**
 * The notification controller class
 *
 * @author Jordy Mol
 */
export class NotificationController {
    /**
     * Creates an object of the notification controller class
     *
     * @author Jordy Mol
     * @param notificationBusinessService A notification business service object
     */
    constructor(
        private notificationBusinessService: NotificationBusinessService
    ) {}

    /**
     * Takes a request for notifications and sends the result back
     *
     * @author Jordy Mol
     * @param req The express request object
     * @param res The express response object
     * @param archived Archived filter
     */
    async getNotifications(req: Request, res: Response, archived: boolean) {
        //TODO: Get email from logged in user
        const notificationData: NotificationModel | null = await this.notificationBusinessService.getNotifications('jordy.mol2@hva.nl', archived);

        if (notificationData === null) {
            res.sendStatus(404);
        } else {
            res.status(200).json(notificationData);
        }
    }

    updateNotification(req: Request, res: Response) {
        this.notificationBusinessService.updateNotification(
            req.params.type,
            //TODO: Get email from authToken
            "jordy.mol2@hva.nl",
            req.body.name,
            req.body.sentAt
        );

        res.sendStatus(200);
    }
}