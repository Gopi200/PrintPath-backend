import { Request, Response } from "express";
import { ContactBusinessService } from "../business/service/contact_business_service";
import { ContactPrefillModel } from "../business/model/contact_prefill_business_model";
import { UserController } from "./user_controller";

/**
 * The contact controller class
 *
 * @author Jordy Mol
 */
export class ContactController {
    /**
     * Creates an object of the contact controller class
     *
     * @author Jordy Mol
     * @param contactBusinessService A contact business service object
     */
    constructor(
        private contactBusinessService: ContactBusinessService
    ) {}

    /**
     * Takes a request for prefill data and sends the result back
     *
     * @author Jordy Mol
     * @param req The express request object
     * @param res The express response object
     */
    async getPrefillData(req: Request, res: Response) {
        const email: string | null = UserController.initializer().checkAuthorization(req.headers);
        if (email == null) {
            res.sendStatus(401);
        } else {
            const prefillData: ContactPrefillModel | null = await this.contactBusinessService.getPrefillData(email);

            if (prefillData === null) {
                res.sendStatus(404);
            } else {
                res.status(200).json(prefillData);
            }
        }
    }

    /**
     * Takes a request to send a question and sends a confirmation back
     *
     * @author Jordy Mol
     * @param req The express request object
     * @param res The express response object
     */
    async sendQuestion(req: Request, res: Response) {
        this.contactBusinessService.sendQuestion(
            req.body.name,
            req.body.email,
            req.body.question
        );

        res.sendStatus(200);
    }
}