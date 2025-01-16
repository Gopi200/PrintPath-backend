import { RowDataPacket } from "mysql2";
import { pool } from "../../util/database";

export class ProjectManageDataModel {
    async getProject(User_email:string, createdAt:number) {
        const [rows] = await pool.promise().execute<RowDataPacket[]>(`SELECT (name, description, goal, UNIX_TIMESTAMP(deadline), frontImagePath) FROM PrintPath.Project WHERE User_email=? AND createdAt=?`, [User_email, createdAt])
        console.log(rows)
        return null
    }
}