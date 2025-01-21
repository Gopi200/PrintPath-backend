import { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../../util/database";
import { ProjectManageData, ProjectManageModel } from "../../business/model/project_manage_business_model";

function createProjectManageModel(projectManageData: ProjectManageData) {
    return new ProjectManageModel(+projectManageData.goal, projectManageData.name, projectManageData.frontImagePath, projectManageData.deadline, projectManageData.description, projectManageData.public === 1, projectManageData.tags)
}

export class ProjectManageDataModel {
    async getProject(User_email:string, createdAt:number): Promise<ProjectManageModel> {
        const [rows] = await pool.promise().execute<RowDataPacket[]>(`SELECT Project.name, Project.description, Project.goal, UNIX_TIMESTAMP(Project.deadline) AS deadline, Project.frontImagePath, Project.public, (SELECT JSON_ARRAYAGG(Project_has_ProjectTag.ProjectTag_name) FROM PrintPath.Project_has_ProjectTag WHERE Project_has_ProjectTag.Project_User_email=Project.User_email AND Project_has_ProjectTag.Project_createdAt=Project.createdAt) AS tags FROM PrintPath.Project WHERE User_email=? AND createdAt=FROM_UNIXTIME(?)`, [User_email, createdAt])
        return createProjectManageModel(rows[0] as ProjectManageData)
    }

    async updateProject(User_email:string, createdAt:number, projectPublic:number): Promise<boolean> {
        const [rows] = await pool.promise().execute<ResultSetHeader>(`UPDATE PrintPath.Project SET public=? WHERE User_email=? AND createdAt=FROM_UNIXTIME(?)`, [projectPublic, User_email, createdAt])
        console.log(rows)
        return rows.affectedRows === 1
    }
}