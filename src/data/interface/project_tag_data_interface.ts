import { TagModel } from "../../business/model/tag_business_model";
import { ProjectTagDataModel } from "../model/project_tag_data_model";
import { ProjectTagCrudInterface } from "./project_tag_crud_interface";

/**
 * @author Robin Walthuis
 */
export class ProjectTagDataInterface implements ProjectTagCrudInterface {
  constructor(private projectTagDataModel: ProjectTagDataModel) {}

  create(): string {
    throw new Error("Method not implemented.");
  }
  read(
    Project_User_email: string,
    Project_createdAt: number
  ): Promise<TagModel[] | null> {
    return this.projectTagDataModel.getProjectTags(
      Project_User_email,
      Project_createdAt
    );
  }
  update(
    Project_User_email: string,
    Project_createdAt: number,
    addedTags: string[],
    removedTags: string[]
  ): void {
    this.projectTagDataModel.updateProjectTags(
      Project_User_email,
      Project_createdAt,
      addedTags,
      removedTags
    );
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
