import { Request, Response } from "express";
import { ImageBusinessService } from "../business/service/image_service";
import { UserController } from "./user_controller";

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
  public constructor(private imageBusinessService: ImageBusinessService) { }


  public createImage(req: Request, res: Response) {
    let data: Buffer[] = [];

    req.on("data", (chunk) => {
      data.push(chunk);
    });

    req.on("end", () => {
      let buffer = Buffer.concat(data);
      const email: string | null = UserController.initializer().checkAuthorization(req.headers);
      if (email != null) {
        const fileName = this.imageBusinessService.createImage(buffer, email);
        res.sendStatus(201);
      } else {
        res.sendStatus(401);
      }
    });
  }

  /**
 * Takes a request for creating an image and sends the path to it back
 * @author Robin Walthuis
 * @param req The express request object
 * @param res The express response object
 */
  public createProjectImage(req: Request, res: Response) {
    let data: Buffer[] = [];

    req.on("data", (chunk) => {
      data.push(chunk);
    });

    req.on("end", () => {
      let buffer = Buffer.concat(data);
      const fileName = this.imageBusinessService.createProjectImage(buffer)
      res.status(200).json(`http://localhost:4001/images/project/${fileName}`);
    });
  }


  async getImage(req: Request, res: Response) {
    try {
      const image: Buffer = await this.imageBusinessService.getImage(req.params.username)
      res.status(200).send(image);
    } catch (error) {
      res.sendStatus(404)
    }
  }

  /**
   * Takes a request for getting an image and sends the image buffer back
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async getProjectImage(req: Request, res: Response) {
    try {
      const image: Buffer = this.imageBusinessService.getProjectImage(req.params.imageID)
      res.status(200).send(image);
    } catch (error) {
      res.sendStatus(404)
    }
  }
}
