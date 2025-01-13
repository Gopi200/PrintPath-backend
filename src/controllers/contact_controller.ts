import { Request, Response } from "express";
import { ContactBusinessService } from "../business/service/contact_business_service";
import { ContactPrefillModel } from "../business/model/contact_prefill_business_model";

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
        //TODO: Get email from logged in user
        const prefillData: ContactPrefillModel | null = await this.contactBusinessService.getPrefillData('jordy.mol2@hva.nl');

        if (prefillData === null) {
            res.sendStatus(404);
        } else {
            res.status(200).json(prefillData);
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