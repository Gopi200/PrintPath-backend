import { Request, Response } from "express";
import { TagBusinessService } from "../business/service/tag_business_service";

export class TagController {
  constructor(private tagBusinessService: TagBusinessService) {}

  async getTags(req: Request, res: Response) {
      const tags = await this.tagBusinessService.getTags();
      if (tags === null) {
        res.sendStatus(404);
      } else {
        res.status(200).json(tags);
      }
  }
}
