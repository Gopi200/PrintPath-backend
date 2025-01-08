import { TagModel } from "../../business/model/tag";

export interface TagCrudInterface {
  create(): void;
  read(): Promise<TagModel[] | null>;
  update(): void;
  delete(): void;
}
