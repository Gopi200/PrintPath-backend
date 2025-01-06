import { Request, Response } from "express";
import { ImageBusinessService } from "../business/service/image_business_service";

export class ImageController {
  public constructor(private imageBusinessService: ImageBusinessService) {}

  public createImage(req: Request, res: Response) {
    let data: Buffer[] = [];

    req.on("data", (chunk) => {
      data.push(chunk);
    });

    req.on("end", () => {
      let buffer = Buffer.concat(data);
      const fileName = this.imageBusinessService.createImage(buffer)
      res.status(200).json(`http://127.0.0.1:4001/images/${fileName}`);
    });
  }

  getImage(req: Request, res: Response) {
    try {
      const image:Buffer = this.imageBusinessService.getImage(req.params.imageID)
      res.status(200).send(image);
    } catch (error) {
      res.sendStatus(404)
    }
  }
}
