import { Request, Response } from "express";
import { ProjectCardBusinessService } from "../business/service/project_card_service";

/**
 * The project card controller class
 * @author Robin Walthuis
 */
export class ProjectCardController {
  /**
   * Creates an object of the project card controller class
   * @author Robin Walthuis
   * @param projectCardBusinessService A project card business service object
   */
  constructor(private projectCardBusinessService: ProjectCardBusinessService) {}

  /**
   * Takes a request for project cards and sends the result back
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async getProjectCards(req: Request, res: Response): Promise<void> {
    if (
      req.query.offset !== undefined &&
      req.query.name !== undefined &&
      req.query.username !== undefined &&
      req.query.finished !== undefined &&
      req.query.tags !== undefined
    ) {
      let tags: string[] = [];
      try {
        tags = JSON.parse(req.query.tags as string) as string[];
      } catch {
        console.log("Tags could not be parsed");
      }
      const projectCardData =
        await this.projectCardBusinessService.getProjectCards(
          req.query.offset as string,
          req.query.name as string,
          req.query.username as string,
          req.query.finished === "true",
          tags
        );
      if (projectCardData === null) {
        res.sendStatus(404);
      } else {
        res.status(200).json(projectCardData);
      }
    } else {
      res.sendStatus(400);
    }
  }
}
