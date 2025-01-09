import { pool } from "../../util/database";
import { TagData, TagModel } from "../../business/model/tag_business_model";
import { RowDataPacket } from "mysql2";

function createTagModel(tagData: TagData[]): TagModel[] {
  return tagData.map((tag) => {
    return new TagModel(tag.name);
  });
}

export class TagDataModel {
  public async getTags(): Promise<TagModel[] | null> {
    try {
      const [rows] = await pool
        .promise()
        .execute<RowDataPacket[]>(
          `SELECT name FROM PrintPath.ProjectTag ORDER BY ProjectTag.usage DESC`
        );
      if (rows !== null) {
        return createTagModel(rows as TagData[]);
      }
    } catch (err) {
      console.log(err);
    }

    return null;
  }
}
