import { Request, Response } from "express";
import { TagBusinessService } from "../business/service/tag_service";

/**
 * The tag controller class
 * @author Robin Walthuis
 */
export class TagController {
  /**
   * Creates an object of the tag controller class
   * @author Robin Walthuis
   * @param tagBusinessService A tag business service object
   */
  constructor(private tagBusinessService: TagBusinessService) {}

  /**
   * Takes a request for tags and sends back the result
   * @param _req The express request object
   * @param res The express response object
   */
  async getTags(_req: Request, res: Response): Promise<void> {
    const tags = await this.tagBusinessService.getTags();
    if (tags === null) {
      res.sendStatus(404);
    } else {
      res.status(200).json(tags);
    }
  }
}
