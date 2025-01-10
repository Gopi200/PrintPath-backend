import { TagModel } from "../../business/model/tag_business_model";

/**
 * @author Robin Walthuis
 */
export interface TagCrudInterface {
  create(): void;
  read(): Promise<TagModel[] | null>;
  update(): void;
  delete(): void;
}
