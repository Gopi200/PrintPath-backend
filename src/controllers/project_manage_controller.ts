import { Request, Response } from "express";
import { ProjectManageBusinessService } from "../business/service/project_manage_service";

export class ProjectManageController {
  /**
   * Creates an object of the project manage controller class
   * @author Robin Walthuis
   * @param projectManageBusinessService A project manage business service object
   */
  constructor(private projectManageBusinessService: ProjectManageBusinessService) {}

  public getProject(req: Request, res: Response) {
    const authToken:string = req.headers.authToken as string
    //TODO check owner of auth token
    const User_email:string = authToken
    const createdAt:number = +req.params.createdAt

    if (authToken && createdAt) {
        const projectData = this.projectManageBusinessService.getProject(User_email, createdAt)
    } else {
        res.sendStatus(400)
    }

    res.status(200).json("S")
  }
}
