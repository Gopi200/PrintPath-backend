import { ProjectSQLCrud } from "../../data/interface/project_data_interface";
import { ProjectTagDataInterface } from "../../data/interface/project_tag_data_interface";
import { ProjectTagDataModel } from "../../data/model/project_tag_data_model";
import { ProjectModel } from "../model/project_business_model";
import { ProjectTagBusinessService } from "./project_tag_business_service";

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

  public async createProject(
    User_email: string,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string,
    tags: string[]
  ): Promise<number> {
    const projectTagBusinessService = new ProjectTagBusinessService(new ProjectTagDataInterface(new ProjectTagDataModel()))
    const createdAt = await this.projectSQLCrud.create(
      User_email,
      name,
      description,
      goal,
      deadline,
      frontImagePath
    );
    console.log(createdAt)
    projectTagBusinessService.updateProjectTags(User_email, createdAt, tags, [])
    return createdAt
  }

  public async updateProject(
    User_email: string,
    createdAt: number,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string,
    tags: string[]
  ): Promise<void> {
    const projectTagBusinessService = new ProjectTagBusinessService(new ProjectTagDataInterface(new ProjectTagDataModel()))
    const existingTags = (await projectTagBusinessService.getProjectTags(User_email, createdAt))?.map((value) => {return value.name})
    let addedTags:string[] = tags
    let removedTags:string[] = []
    if (existingTags) {
      addedTags = tags.filter((value) => {return !existingTags?.includes(value)})
      removedTags = existingTags?.filter((value) => {return !tags.includes(value)})
    }
    projectTagBusinessService.updateProjectTags(User_email, createdAt, addedTags, removedTags)
    this.projectSQLCrud.update(
      User_email,
      createdAt,
      name,
      description,
      goal,
      deadline,
      frontImagePath
    );
  }
}

