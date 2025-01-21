import { ProjectCardSQLCrud } from "../../data/interface/project_card_data_interface";
import { ProjectCardModel } from "../model/project_card_business_model";

/**
 * The project card business service class
 * @author Robin Walthuis
 */
export class ProjectCardBusinessService {
  /**
   * Creates an object of the project card business service class
   * @author Robin Walthuis
   * @param projectCardSQLCrud a project card sql crud object
   */
  constructor(private projectCardSQLCrud: ProjectCardSQLCrud) {}

  /**
   * Gets project cards from the project card sql crud object
   * @author Robin Walthuis
   * @param offset The offset of the project cards being requested
   * @param name The name of the project that is being filtered for
   * @param username The username of the creator that is being filtered for
   * @param finished Whether or not the finished filter is enabled
   * @param tags The tags that are being filtered for
   * @returns Either a project card business model object or null
   */
  public getProjectCards(
    offset: string,
    name: string,
    username: string,
    finished: boolean,
    tags: string[]
  ): Promise<ProjectCardModel | null> {
    return this.projectCardSQLCrud.read(offset, name, username, finished, tags);
  }
}
