import * as express from 'express';
import { ServiceFaq } from '../business/service/serviceFaq';
import { businessmodelFaq } from '../business/model/faq';
import { BusinessModelTopic } from "../business/model/topic";
import { businessmodelQuestion } from '../business/model/question';

export class faqController {
    public constructor(private faqService: ServiceFaq) {

    }
    /**
     * wacht op getFaqs(), checkt of alles ok is, stuurt het resultaat terug aan de frontend
     * @author Melissa
     * @param req de request die wordt meegegeven uit de frontend
     * @param res de response die wordt teruggegeven aan de frontend
     */
    public async getFaqs(req: express.Request, res: express.Response): Promise<void> {

        let faq: businessmodelFaq[] | null = await this.faqService.getFaqs();   //deze variabele is de response
        if (faq == null) {
            res.status(404).json({ message: "Not Found" });   // kijk of de response null is of niet. als het null is, geef een 404 terug
        } else {
            res.status(201).json(faq);  // als het geen null is, geef de response terug
        }
    }

    /**
     * wacht op getQuestionById(req.body), checkt of alles ok is, stuurt het resultaat terug aan de frontend
     * @author Melissa
     * @param req de request die wordt meegegeven uit de frontend
     * @param res de response die wordt teruggegeven aan de frontend
     */
    public async getQuestionById(req: express.Request, res: express.Response): Promise<void> {
        let faq: businessmodelQuestion | null = await this.faqService.getQuestionById(req.params.question + "?");
        if (faq == null) {
            res.status(404).json({ message: "Not Found" });
        } else {
            res.status(201).json(faq);
        }
    }

    /**
     * wacht op editQuestion(req.body), checkt of alles ok is, laat zien dat alles ok is met de http status code (?)
     * @author Melissa
     * @param req de request die wordt meegegeven uit de frontend
     * @param res de response die wordt teruggegeven aan de frontend
     */
    public async editQuestion(req: express.Request, res: express.Response): Promise<void> {
        let question: businessmodelQuestion | null = await this.faqService.editQuestion(req.body);
        if (question == null) {
            res.status(404).json({ message: "Not Found" });
        } else {
            res.status(201).json(question)
        }
    }

    /**
     * wacht op getFaqsByTopic(), checkt of alles ok is, stuurt het resultaat terug aan de frontend
     * @author Melissa
     * @param req de request die wordt meegegeven uit de frontend
     * @param res de response die wordt teruggegeven aan de frontend
     */
    public async getFaqsByTopic(req: express.Request, res: express.Response): Promise<void> {
        let faq: BusinessModelTopic | null = await this.faqService.getFaqsByTopic(req.params.topic) as BusinessModelTopic | null;
        console.log(faq);
        if (faq == null) {
            res.status(404).json({ message: "Not Found" });
        } else {
            res.status(201).json(faq);
        }
    }
}