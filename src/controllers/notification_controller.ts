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
        const email: string | null = UserController.initializer().checkAuthorization(req.headers);
        if (email == null) {
            res.sendStatus(401);
        } else {
            const notificationData: NotificationModel | null = await this.notificationBusinessService.getNotifications(email, archived);

            if (notificationData === null) {
                res.sendStatus(404);
            } else {
                res.status(200).json(notificationData);
            }
        }
    }

    /**
     * Functie om alle ongelezen notificaties van een specifieke gebruiker te tellen
     * @param req de request aan de backend, hierin staat ook het emailadres van de gebruiker waar het om gaat
     * @param res de response die wordt teruggegeven aan de frontend; het aantal ongelzezen notificaties
     * @author Melissa
     */
    async countNotifications(req: Request, res: Response) {
        const email: string = UserController.initializer().checkAuthorization(req.headers)!;
        if (email === null) {
            res.sendStatus(401);
        } else {
            const notificationCount: number | null = await this.notificationBusinessService.getNotificationCount(email);
            if (notificationCount === null) {
                res.sendStatus(404);
            } else {
                res.status(200).json(notificationCount);
            }
        }
    }

    updateNotification(req: Request, res: Response) {
        const email: string | null = UserController.initializer().checkAuthorization(req.headers);
        if (email == null) {
            res.sendStatus(401);
        } else {
            this.notificationBusinessService.updateNotification(
                req.params.type,
                email,
                req.body.name,
                req.body.sentAt
            );

            res.sendStatus(200);
        }



    }
}