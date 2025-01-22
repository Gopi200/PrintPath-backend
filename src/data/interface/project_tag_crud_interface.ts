import { TagModel } from "../../business/model/tag_business_model";

/**
 * @author Robin Walthuis
 */
export interface ProjectTagCrudInterface {
  create(): void;
  read(
    Project_User_email: string,
    Project_createdAt: number
  ): Promise<TagModel[] | null>;
  update(
    Project_User_email: string,
    Project_createdAt: number,
    addedTags: string[],
    removedTags: string[]
  ): void;
  delete(): void;
}
