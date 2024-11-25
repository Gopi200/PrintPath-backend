import { TagCrudInterface } from "./tag_crud_interface";
import { TagModel } from "../../business/model/tag";
import { TagDataModel } from "../models/tag";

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
