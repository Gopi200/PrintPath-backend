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

  async createProject(req: Request, res: Response): Promise<void> {
    const authToken:string = req.body.authToken
    //TODO check who authtoken belongs to
    const User_email:string = authToken
    const name:string = req.body.name
    const description:string = req.body.description
    const goal:number = req.body.goal
    const deadline:number = req.body.deadline
    const frontImagePath:string = req.body.frontImagePath
    const tags:string[] = req.body.tags
    if (name !== null && description !== null && goal !== null && deadline !== null && frontImagePath !== null && tags !== null) {
      const createdAt = await this.projectBusinessService.createProject(User_email, name, description, goal, deadline, frontImagePath, tags)
      res.status(201).json(createdAt)
    } else {
      res.sendStatus(400)
    }
  }

  updateProject(req: Request, res: Response) {
    const authToken:string = req.body.authToken
    //TODO check who authtoken belongs to
    const User_email:string = authToken
    const name:string = req.body.name
    const description:string = req.body.description
    const goal:number = req.body.goal
    const deadline:number = req.body.deadline
    const frontImagePath:string = req.body.frontImagePath
    const createdAt: number = req.body.createdAt
    const tags:string[] = req.body.tags
    if (name !== null && createdAt !== null && description !== null && goal !== null && deadline !== null && frontImagePath !== null) {
      this.projectBusinessService.updateProject(User_email, createdAt, name, description, goal, deadline, frontImagePath, tags)
      res.sendStatus(200)
    } else {
      res.sendStatus(400)
    }
  }
}
