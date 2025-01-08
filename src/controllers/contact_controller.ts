import { Request, Response } from "express";
import { ContactBusinessService } from "../business/service/contact_business_service";
import { ContactPrefillModel } from "../business/model/contact_prefill_business_model";

export class ContactController {
    constructor(
        private contactBusinessService: ContactBusinessService
    ) {}

    async getPrefillData(req: Request, res: Response) {
        //TODO: Get email from logged in user
        const prefillData: ContactPrefillModel | null = await this.contactBusinessService.getPrefillData('jordy.mol2@hva.nl');

        if (prefillData === null) {
            res.sendStatus(404);
        } else {
            res.status(200).json(prefillData);
        }
    }

    async sendQuestion(req: Request, res: Response) {
        this.contactBusinessService.sendQuestion(
            req.body.name,
            req.body.email,
            req.body.question
        );

        res.sendStatus(200);
    }
}