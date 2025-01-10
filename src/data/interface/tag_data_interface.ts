import { TagCrudInterface } from "./tag_crud_interface";
import { TagModel } from "../../business/model/tag_business_model";
import { TagDataModel } from "../model/tag_data_model";

/**
 * @author Robin Walthuis
 */
export class TagSQLCrud implements TagCrudInterface {
  constructor(private tagDataModel: TagDataModel) {}

  create(): string {
    throw new Error("Method not implemented.");
  }
  read(): Promise<TagModel[] | null> {
    return this.tagDataModel.getTags();
  }
  update(): void {
    throw new Error("Method not implemented.");
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
