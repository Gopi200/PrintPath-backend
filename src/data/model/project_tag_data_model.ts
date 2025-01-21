import { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../../util/database";
import { TagModel, TagData } from "../../business/model/tag_business_model";

function createTagModel(tagData: TagData[]): TagModel[] {
    return tagData.map((tag) => {
      return new TagModel(tag.name);
    });
  }

export class ProjectTagDataModel {
    public async getProjectTags(Project_User_email: string, Project_createdAt:number): Promise<TagModel[]> {
        const [rows] = await pool.promise().execute<RowDataPacket[]>(`SELECT ProjectTag_name AS name FROM Project_has_ProjectTag WHERE Project_User_email=? AND Project_createdAt=FROM_UNIXTIME(?)`, [Project_User_email, Project_createdAt])
        return createTagModel(rows as TagData[])
    }

    public async updateProjectTags(Project_User_email:string, Project_createdAt:number, addedTags: string[], removedTags: string[]): Promise<void> {
        let query = "SET @Project_User_email = ? COLLATE 'utf8mb4_0900_ai_ci', @Project_createdAt = FROM_UNIXTIME(?);"
        let params:Array<string | string[] | string[][]> = [Project_User_email, Project_createdAt.toString()]
        if (addedTags.length > 0) {
          const inserts = addedTags.map((tag) => {return [Project_User_email, new Date(Project_createdAt*1000).toISOString().slice(0,19).replace("T", " "), tag]})
          query += `
          INSERT INTO PrintPath.Project_has_ProjectTag (Project_User_email, Project_createdAt, ProjectTag_name) VALUES ?;
            UPDATE ProjectTag SET ProjectTag.usage=ProjectTag.usage+1 WHERE name IN (?);`
          params = params.concat([inserts, addedTags])
        }
        if (removedTags.length > 0) {
          query += `
          DELETE FROM PrintPath.Project_has_ProjectTag WHERE Project_has_ProjectTag.Project_User_email = @Project_User_email AND Project_has_ProjectTag.Project_createdAt=@Project_createdAt AND Project_has_ProjectTag.ProjectTag_name IN (?);
            UPDATE ProjectTag SET ProjectTag.usage=ProjectTag.usage-1 WHERE name IN (?);`
          params = params.concat([removedTags, removedTags])
        }
        const [rows] = await pool.promise().query<ResultSetHeader>(query, params)
    }
}