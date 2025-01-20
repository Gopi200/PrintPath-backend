import { TagSQLCrud } from "../../data/interface/tag_data_interface";
import { TagModel } from "../model/tag_business_model";

/**
 * The tag business service class
 * @author Robin Walthuis
 */
export class TagBusinessService {
  /**
   * Creates an object of the tag business service class
   * @author Robin Walthuis
   * @param tagSQLCrud A tag sql crud object
   */
  constructor(private tagSQLCrud: TagSQLCrud) {}

  /**
   * Gets all tags from the tag sql crud object
   * @author Robin Walthuis
   * @returns Either an array of tag business models or null
   */
  public getTags(): Promise<TagModel[] | null> {
    return this.tagSQLCrud.read();
  }
}
