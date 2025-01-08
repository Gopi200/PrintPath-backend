import { ProjectSQLCrud } from "../../data/interface/projectSQLCrud";
import { ProjectModel } from "../model/project";

export class ProjectBusinessService {
  constructor(private projectSQLCrud: ProjectSQLCrud) {}

  public getProjectDetails(
    username: string,
    createdAt: number
  ): Promise<ProjectModel | null> {
    return this.projectSQLCrud.read(username, createdAt);
  }
}
