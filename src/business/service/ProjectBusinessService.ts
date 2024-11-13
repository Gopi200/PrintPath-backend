import { ProjectSQLCrud } from "../../data/Interface/projectSQLCrud";
import { ProjectModel } from "../model/project";

export class ProjectBusinessService {
  constructor(private projectSQLCrud: ProjectSQLCrud) {}

  public getProjectDetails(
    User_email: string,
    createdAt: number
  ): Promise<ProjectModel | null> {
    return this.projectSQLCrud.read(User_email, createdAt);
  }
}
