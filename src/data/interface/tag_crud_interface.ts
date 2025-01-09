import { TagModel } from "../../business/model/tag_business_model";

export interface TagCrudInterface {
  create(): void;
  read(): Promise<TagModel[] | null>;
  update(): void;
  delete(): void;
}
