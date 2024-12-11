import { Request, Response } from "express";
import { ProjectBusinessService } from "../business/service/ProjectBusinessService";

export class ProjectController {
  constructor(private projectBusinessService: ProjectBusinessService) {}

  async getProjectDetails(req: Request, res: Response) {
    if (
      req.query.username !== undefined &&
      req.query.createdAt !== undefined
    ) {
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
