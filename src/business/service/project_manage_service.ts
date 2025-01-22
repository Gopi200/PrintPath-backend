import { ProjectManageDataInterface } from "../../data/interface/project_manage_data_interface";
import { ProjectManageModel } from "../model/project_manage_business_model";

/**
 * The project manage business service class
 * @author Robin Walthuis
 */
export class ProjectManageBusinessService {
  /**
   * Creates an object of the project manage business service class
   * @author Robin Walthuis
   * @param projectManageDataInterface A project manage data interface object
   */
  constructor(private projectManageDataInterface: ProjectManageDataInterface) {}

  /**
   * Gets the project management details of a specific project
   * @param User_email The email of the creator of the project
   * @param createdAt The timestamp at which the project was created
   * @returns The project management details
   * @author Robin Walthuis
   */
  getProject(
    User_email: string,
    createdAt: number
  ): Promise<ProjectManageModel | null> {
    return this.projectManageDataInterface.read(User_email, createdAt);
  }

  /**
   * Updates the public status of a specific project
   * @param User_email The email of the creator of the project
   * @param createdAt The timestamp at which the project was created
   * @param projectPublic Whether to set public to true or false
   * @returns Whether it was successful or not
   * @author Robin Walthuis
   */
  updateProject(
    User_email: string,
    createdAt: number,
    projectPublic: number
  ): Promise<boolean> {
    return this.projectManageDataInterface.update(
      User_email,
      createdAt,
      projectPublic
    );
  }
}
