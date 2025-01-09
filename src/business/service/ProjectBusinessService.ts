import { ProjectSQLCrud } from "../../data/interface/project_data_interface";
import { ProjectModel } from "../model/project_business_model";

export class ProjectBusinessService {
  constructor(private projectSQLCrud: ProjectSQLCrud) {}

  public getProjectDetails(
    username: string,
    createdAt: number
  ): Promise<ProjectModel | null> {
    return this.projectSQLCrud.read(username, createdAt);
  }
}
