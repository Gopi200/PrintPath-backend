import { ProjectModel } from "../../business/model/project_business_model";
import { ProjectDataModel } from "../model/project_data_model";
import { ProjectCrudInterface } from "./project_crud_interface";

/**
 * @author Robin Walthuis
 */
export class ProjectSQLCrud implements ProjectCrudInterface {
  constructor(private projectDataModel: ProjectDataModel) {}

  create(
    User_email: string,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string
  ): Promise<number> {
    return this.projectDataModel.createProject(
      User_email,
      name,
      description,
      goal,
      deadline,
      frontImagePath
    );
  }
  read(username: string, createdAt: number): Promise<ProjectModel | null> {
    return this.projectDataModel.getProjectDetails(username, createdAt);
  }
  update(
    User_email: string,
    createdAt: number,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string
  ): void {
    this.projectDataModel.updateProject(
      User_email,
      createdAt,
      name,
      description,
      goal,
      deadline,
      frontImagePath
    );
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
