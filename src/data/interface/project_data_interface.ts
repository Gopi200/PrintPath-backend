import { ProjectModel } from "../../business/model/project_business_model";
import { ProjectDataModel } from "../model/project_data_model";
import { ProjectCrudInterface } from "./project_crud_interface";

/**
 * @author Robin Walthuis
 */
export class ProjectSQLCrud implements ProjectCrudInterface {
  constructor(private projectDataModel: ProjectDataModel) {}

  create(): string {
    throw new Error("Method not implemented.");
  }
  read(username: string, createdAt: number): Promise<ProjectModel | null> {
    return this.projectDataModel.getProjectDetails(username, createdAt);
  }
  update(): void {
    throw new Error("Method not implemented.");
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
