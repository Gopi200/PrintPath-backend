import { Request, Response } from "express";
import { ProjectBusinessService } from "../business/service/project_service";

/**
 * The project controller class
 * @author Robin Walthuis
 */
export class ProjectController {
  /**
   * Creates an object of the project controller class
   * @author Robin Walthuis
   * @param projectBusinessService A project business service object
   */
  constructor(private projectBusinessService: ProjectBusinessService) {}

  /**
   * Takes a request for project details and sends the result back
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async getProjectDetails(req: Request, res: Response): Promise<void> {
    if (req.query.username !== undefined && req.query.createdAt !== undefined) {
      const projectData = await this.projectBusinessService.getProjectDetails(
        req.query.username as string,
        +req.query.createdAt
      );
      if (projectData === null) {
        res.sendStatus(404);
      } else {
        res.status(200).json(projectData);
      }
    } else {
      res.sendStatus(400);
    }
  }
}
