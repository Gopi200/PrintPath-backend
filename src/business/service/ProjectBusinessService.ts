import { ProjectSQLCrud } from "../../data/Interface/projectSQLCrud";
import { ProjectModel } from "../model/project";

export class ProjectBusinessService {
  constructor(private projectSQLCrud: ProjectSQLCrud) {}

  public getProjectDetails(
    username: string,
    createdAt: number
  ): Promise<ProjectModel | null> {
    return this.projectSQLCrud.read(username, createdAt);
  }

  public createProject(
    User_email: string,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string
  ): Promise<number> {
    return this.projectSQLCrud.create(
      User_email,
      name,
      description,
      goal,
      deadline,
      frontImagePath
    );
  }
}
