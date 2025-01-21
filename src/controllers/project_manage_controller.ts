import { Request, Response } from "express";
import { ProjectManageBusinessService } from "../business/service/project_manage_service";
import { UserController } from "./user_controller";

export class ProjectManageController {
  /**
   * Creates an object of the project manage controller class
   * @author Robin Walthuis
   * @param projectManageBusinessService A project manage business service object
   */
  constructor(private projectManageBusinessService: ProjectManageBusinessService) {}

  public async getProject(req: Request, res: Response) {
    const User_email = UserController.initializer().checkAuthorization(req.headers)
    const createdAt:number = +req.params.createdAt

    if (User_email && createdAt) {
        const projectData = await this.projectManageBusinessService.getProject(User_email, createdAt)
        res.status(200).json(projectData)
    } else {
        res.sendStatus(400)
    }
  }

  public async updateProject(req: Request, res: Response) {
    const User_email = UserController.initializer().checkAuthorization(req.headers)
    const createdAt:number = +req.params.createdAt
    const projectPublic: number = req.body.public? 1:0

    if (User_email && createdAt) {
        const success = await this.projectManageBusinessService.updateProject(User_email, createdAt, projectPublic)
        if (success) {res.sendStatus(200)}
        else {res.sendStatus(404)}
    } else {
        res.sendStatus(400)
    }
  }
}
