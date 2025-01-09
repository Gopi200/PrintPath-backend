import { ProjectCardSQLCrud } from "../../data/interface/project_card_data_interface";
import { ProjectCardModel } from "../model/project_card_business_model";

export class ProjectCardBusinessService {
  constructor(private projectCardSQLCrud: ProjectCardSQLCrud) {}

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
