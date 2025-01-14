import { ProjectSQLCrud } from "../../data/interface/project_data_interface";
import { ProjectModel } from "../model/project_business_model";

/**
 * The project business service class
 * @author Robin Walthuis
 */
export class ProjectBusinessService {
  /**
   * Creates an object of the project business service class
   * @author Robin Walthuis
   * @param projectSQLCrud A project sql crud object
   */
  constructor(private projectSQLCrud: ProjectSQLCrud) {}

  /**
   * Gets project details from the project sql crud object
   * @author Robin Walthuis
   * @param username The username of the creator of the project
   * @param createdAt The timestamp at which the project was created
   * @returns Either a project business model object or null
   */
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
