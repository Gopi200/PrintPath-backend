import { Request, Response } from "express";
import { CarouselBusinessService } from "../business/service/carousel_business_service";
import { CarouselBusinessModel } from "../business/model/carousel_business_model";

export class CarouselController {
    private carouselService:CarouselBusinessService;
    public constructor(carouselService:CarouselBusinessService) {
        this.carouselService = carouselService;
    }

    async getProjects(req: Request, res: Response) {
        if (req.query.amount === undefined) {
            res.sendStatus(400);
        } else {
            const amount:Number = +req.query.amount;
            const projects:CarouselBusinessModel[] = await this.carouselService.getProjects(amount);
            res.status(200).json(
                projects
            );
            if (projects.length === 0) {
                res.status(404)
            }
        }
    }
}