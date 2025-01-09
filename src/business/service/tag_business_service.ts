import { TagSQLCrud } from "../../data/interface/tag_data_interface";
import { TagModel } from "../model/tag_business_model";

export class TagBusinessService {
  constructor(private tagSQLCrud: TagSQLCrud) {}

  public getTags(
  ): Promise<TagModel[] | null> {
    return this.tagSQLCrud.read();
  }
}
