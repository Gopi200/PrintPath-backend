import { ProjectTagDataInterface } from "../../data/interface/project_tag_data_interface";
import { TagModel } from "../model/tag_business_model";

/**
 * The tag business service class
 * @author Robin Walthuis
 */
export class ProjectTagBusinessService {
  /**
   * Creates an object of the tag business service class
   * @author Robin Walthuis
   * @param projectTagDataInterface A tag sql crud object
   */
  constructor(private projectTagDataInterface: ProjectTagDataInterface) {}

  /**
   * Gets all tags from the tag sql crud object
   * @author Robin Walthuis
   * @returns Either an array of tag business models or null
   */
  public getProjectTags(Project_User_email:string, Project_createdAt:number): Promise<TagModel[] | null> {
    return this.projectTagDataInterface.read(Project_User_email, Project_createdAt);
  }

  public updateProjectTags(Project_User_email:string, Project_createdAt:number, addedTags: string[], removedTags: string[]) {
    this.projectTagDataInterface.update(Project_User_email, Project_createdAt, addedTags, removedTags)
  }
}
