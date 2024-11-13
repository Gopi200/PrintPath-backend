import { ProjectModel } from "../../business/model/project";
import { ProjectDataModel } from "../models/project";
import { ProjectCrudInterface } from "./projectCrudInterface";

export class ProjectSQLCrud implements ProjectCrudInterface {
  constructor(private projectDataModel: ProjectDataModel) {}

  create(): string {
    throw new Error("Method not implemented.");
  }
  read(User_email: string, createdAt: number): Promise<ProjectModel | null> {
    return this.projectDataModel.getProjectDetails(User_email, createdAt);
  }
  update(): void {
    throw new Error("Method not implemented.");
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
