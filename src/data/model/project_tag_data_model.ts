import { FieldPacket, ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../../util/database";
import { TagModel, TagData } from "../../business/model/tag_business_model";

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
 * The project tag data model class
 * @author Robin Walthuis
 */
export class ProjectTagDataModel {
  /**
   * Gets all tags of a specific project
   * @author Robin Walthuis
   * @param Project_User_email The email of the creator of the project
   * @param Project_createdAt The timestamp at which the project was created
   * @returns Either an array of tag business models or null
   */
  public async getProjectTags(
    Project_User_email: string,
    Project_createdAt: number
  ): Promise<TagModel[]> {
    const [rows] = await pool
      .promise()
      .execute<RowDataPacket[]>(
        `SELECT ProjectTag_name AS name FROM Project_has_ProjectTag WHERE Project_User_email=? AND Project_createdAt=FROM_UNIXTIME(?)`,
        [Project_User_email, Project_createdAt]
      );
    return createTagModel(rows as TagData[]);
  }

  /**
   * Adds and/or removes tags to/from a project
   * @param Project_User_email The email of the creator of the project
   * @param Project_createdAt The timestamp at which the project was created
   * @param addedTags The tags that are being newly added to the project
   * @param removedTags The tags that are being removed from the project
   * @author Robin Walthuis
   */
  public async updateProjectTags(
    Project_User_email: string,
    Project_createdAt: number,
    addedTags: string[],
    removedTags: string[]
  ): Promise<void> {
    let query =
      "SET @Project_User_email = ? COLLATE 'utf8mb4_0900_ai_ci', @Project_createdAt = FROM_UNIXTIME(?);";
    let params: Array<string | string[] | string[][]> = [
      Project_User_email,
      Project_createdAt.toString(),
    ];
    if (addedTags.length > 0) {
      const inserts = addedTags.map((tag) => {
        return [
          Project_User_email,
          new Date(Project_createdAt * 1000)
            .toISOString()
            .slice(0, 19)
            .replace("T", " "),
          tag,
        ];
      });
      query += `
          INSERT INTO PrintPath.Project_has_ProjectTag (Project_User_email, Project_createdAt, ProjectTag_name) VALUES ?;
            UPDATE ProjectTag SET ProjectTag.usage=ProjectTag.usage+1 WHERE name IN (?);`;
      params = params.concat([inserts, addedTags]);
    }
    if (removedTags.length > 0) {
      query += `
          DELETE FROM PrintPath.Project_has_ProjectTag WHERE Project_has_ProjectTag.Project_User_email = @Project_User_email AND Project_has_ProjectTag.Project_createdAt=@Project_createdAt AND Project_has_ProjectTag.ProjectTag_name IN (?);
            UPDATE ProjectTag SET ProjectTag.usage=ProjectTag.usage-1 WHERE name IN (?);`;
      params = params.concat([removedTags, removedTags]);
    }
    let affectedRows = 0
    while (affectedRows === 0) {
      try {
        const result = await pool.promise().query<ResultSetHeader>(query, params) as unknown as [ResultSetHeader[], FieldPacket[]];
        affectedRows += result[0][1].affectedRows
      } catch {
      }
    }
  }
}
