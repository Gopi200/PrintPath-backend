import { Request, Response } from "express";
import { ImageBusinessService } from "../business/service/image_service";

/**
 * The image controller class
 * @author Robin Walthuis
 */
export class ImageController {
  /**
   * Creates an object of the image controller class
   * @author Robin Walthuis
   * @param imageBusinessService An image business service object
   */
  public constructor(private imageBusinessService: ImageBusinessService) {}

  /**
   * Takes a request for creating an image and sends the path to it back
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  public createImage(req: Request, res: Response) {
    let data: Buffer[] = [];

    req.on("data", (chunk) => {
      data.push(chunk);
    });

    req.on("end", () => {
      let buffer = Buffer.concat(data);
      const fileName = this.imageBusinessService.createImage(buffer)
      res.status(200).json(`http://localhost:4001/images/${fileName}`);
    });
  }

  /**
   * Takes a request for getting an image and sends the image buffer back
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  getImage(req: Request, res: Response) {
    try {
      const image:Buffer = this.imageBusinessService.getImage(req.params.imageID)
      res.status(200).send(image);
    } catch (error) {
      res.sendStatus(404)
    }
  }
}
