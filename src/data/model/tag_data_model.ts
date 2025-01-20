import { pool } from "../../util/database";
import { TagData, TagModel } from "../../business/model/tag_business_model";
import { RowDataPacket } from "mysql2";

/**
 * Creates a tag business model object from tag data
 * @author Robin Walthuis
 * @param tagData Tag data as received from the database
 * @returns An array of tag business model objects
 */
function createTagModel(tagData: TagData[]): TagModel[] {
  return tagData.map((tag) => {
    return new TagModel(tag.name);
  });
}

/**
 * The tag data model class
 * @author Robin Walthuis
 */
export class TagDataModel {
  /**
   * Gets all tags from the database
   * @author Robin Walthuis
   * @returns Either an array of tag business models or null
   */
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
