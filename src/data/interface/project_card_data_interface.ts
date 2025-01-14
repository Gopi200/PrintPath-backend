import { ProjectCardModel } from "../../business/model/project_card_business_model";
import { ProjectCardDataModel } from "../model/project_card_data_model";
import { ProjectCardCrudInterface } from "./project_card_crud_interface";

/**
 * @author Robin Walthuis
 */
export class ProjectCardSQLCrud implements ProjectCardCrudInterface {
  constructor(private projectDataModel: ProjectCardDataModel) {}

  create(): string {
    throw new Error("Method not implemented.");
  }
  read(
    offset: string,
    name: string,
    username: string,
    finished: boolean,
    tags: string[]
  ): Promise<ProjectCardModel | null> {
    return this.projectDataModel.getProjectCards(
      offset,
      name,
      username,
      finished,
      tags
    );
  }
  update(): void {
    throw new Error("Method not implemented.");
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
