import * as express from 'express';
import { businessFaq } from '../business/service/serviceFaq';
import { businessmodelFaq } from '../business/model/faq';

export class faqController {
    public constructor(private faqService: businessFaq.ServiceFaq) {

    }

    public async getFaqs(req: express.Request, res: express.Response): Promise<void> {

        let faq: businessmodelFaq.Faq[] | null = await this.faqService.getFaqs();
        if (faq == null) {
            res.statusCode = 404;
        } else {
            res.status(201).json(faq);
        }
    }

    public async getFaqsByTopic(req: express.Request, res: express.Response):Promise<void> {
        let faq: Array<string> | null = await this.faqService.getFaqsByTopic(req.params.topic);
        if (faq == null) {
            res.statusCode = 404;
        } else {
            res.status(201).json(faq);
        }
    }
}