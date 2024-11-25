import { TagSQLCrud } from "../../data/Interface/tag_SQL_crud";
import { TagModel } from "../model/tag";

export class TagBusinessService {
  constructor(private tagSQLCrud: TagSQLCrud) {}

  public getTags(
  ): Promise<TagModel[] | null> {
    return this.tagSQLCrud.read();
  }
}
