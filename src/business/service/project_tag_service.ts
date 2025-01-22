import { ProjectTagDataInterface } from "../../data/interface/project_tag_data_interface";
import { TagModel } from "../model/tag_business_model";

/**
 * The project tag business service class
 * @author Robin Walthuis
 */
export class ProjectTagBusinessService {
  /**
   * Creates an object of the project tag business service class
   * @author Robin Walthuis
   * @param projectTagDataInterface A project tag data interface object
   */
  constructor(private projectTagDataInterface: ProjectTagDataInterface) {}

  /**
   * Gets all tags of a specific project
   * @author Robin Walthuis
   * @param Project_User_email The email of the creator of the project
   * @param Project_createdAt The timestamp at which the project was created
   * @returns Either an array of tag business models or null
   */
  public getProjectTags(
    Project_User_email: string,
    Project_createdAt: number
  ): Promise<TagModel[] | null> {
    return this.projectTagDataInterface.read(
      Project_User_email,
      Project_createdAt
    );
  }

  /**
   * Adds and/or removes tags to/from a project
   * @param Project_User_email The email of the creator of the project
   * @param Project_createdAt The timestamp at which the project was created
   * @param addedTags The tags that are being newly added to the project
   * @param removedTags The tags that are being removed from the project
   * @author Robin Walthuis
   */
  public updateProjectTags(
    Project_User_email: string,
    Project_createdAt: number,
    addedTags: string[],
    removedTags: string[]
  ) {
    this.projectTagDataInterface.update(
      Project_User_email,
      Project_createdAt,
      addedTags,
      removedTags
    );
  }
}
