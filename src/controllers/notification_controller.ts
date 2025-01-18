import { Request, Response } from "express";
import { NotificationBusinessService } from "../business/service/notification_business_service";
import { NotificationModel } from "../business/model/notification_business_model";
import { UserController } from "./user_controller";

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
    ) { }

    /**
     * Takes a request for notifications and sends the result back
     *
     * @author Jordy Mol
     * @param req The express request object
     * @param res The express response object
     */
    async getNotifications(req: Request, res: Response) {
        //TODO: Get email from logged in user
        const notificationData: NotificationModel | null = await this.notificationBusinessService.getNotifications('jordy.mol2@hva.nl');

        if (notificationData === null) {
            res.sendStatus(404);
        } else {
            res.status(200).json(notificationData);
        }
    }

    /**
     * @author Melissa
     * De bestaande functie telt al alle niet-gearchiveerde notificaties. Ik pak dit stukje data uit de bestaande query om tijd te besparen, tijd die we hard nodig hebben.
     * @param req de request aan de backend
     * @param res de response die wordt teruggegeven aan de frontend
     */
    async countNotifications(req: Request, res: Response) {
        const email: string = UserController.initializer().checkAuthorization(req.headers)!;
        if (email === null) {
            res.sendStatus(401);
        } else {
            const notificationData: NotificationModel | null = await this.notificationBusinessService.getNotifications(email);
            if (notificationData === null) {
                res.sendStatus(404);
            } else {
                res.status(200).json(notificationData.notificationAmount);
            }
        }



    }
}