import { Request, Response } from "express";
import { ProjectBusinessService } from "../business/service/project_service";
import { UserController } from "./user_controller";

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

  /**
   * Takes a request for creating a project and sends the createdAt timestamp back
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async createProject(req: Request, res: Response): Promise<void> {
    const User_email = UserController.initializer().checkAuthorization(
      req.headers
    );
    const name: string = req.body.name;
    const description: string = req.body.description;
    const goal: number = req.body.goal;
    const deadline: number = req.body.deadline;
    const frontImagePath: string = req.body.frontImagePath;
    const tags: string[] = req.body.tags;
    if (!User_email) {
      res.sendStatus(401);
    } else if (
      name !== null &&
      description !== null &&
      goal !== null &&
      deadline !== null &&
      frontImagePath !== null &&
      tags !== null
    ) {
      const createdAt = await this.projectBusinessService.createProject(
        User_email,
        name,
        description,
        goal,
        deadline,
        frontImagePath,
        tags
      );
      res.status(201).json(createdAt);
    } else {
      res.sendStatus(400);
    }
  }

  /**
   * Takes a request for updating a project
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  updateProject(req: Request, res: Response) {
    const User_email = UserController.initializer().checkAuthorization(
      req.headers
    );
    const name: string = req.body.name;
    const description: string = req.body.description;
    const goal: number = req.body.goal;
    const deadline: number = req.body.deadline;
    const frontImagePath: string = req.body.frontImagePath;
    const createdAt: number = req.body.createdAt;
    const tags: string[] = req.body.tags;
    if (!User_email) {
      res.sendStatus(401);
    } else if (
      name !== null &&
      createdAt !== null &&
      description !== null &&
      goal !== null &&
      deadline !== null &&
      frontImagePath !== null
    ) {
      this.projectBusinessService.updateProject(
        User_email,
        createdAt,
        name,
        description,
        goal,
        deadline,
        frontImagePath,
        tags
      );
      res.sendStatus(200);
    } else {
      res.sendStatus(400);
    }
  }
}
