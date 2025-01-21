import { Request, Response } from "express";
import { CarouselBusinessService } from "../business/service/carousel_business_service";
import { CarouselBusinessModel } from "../business/model/carousel_business_model";

/**
 * the carousel controller class
 * @author Denny Ye
 */
export class CarouselController {
    private carouselService:CarouselBusinessService;
    /**
     * Creates an object of the carousel controller class
     * @author Denny Ye
     * @param carouselService A carousel business service object
     */
    public constructor(carouselService:CarouselBusinessService) {
        this.carouselService = carouselService;
    }

    /**
     * Takes a request for project data and sends the result back
     * @param req The express request object
     * @param res The express response object
     */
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