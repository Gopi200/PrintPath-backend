import { RowDataPacket } from "mysql2";
import { pool } from "../../util/database";
import { CarouselBusinessModel, Projects } from "../../business/model/carousel_business_model";

/**
 * the carousel data model class.
 * @author Denny Ye
 */
export class CarouselDataModel {
    /**
     * Retrieve projects from the database.
     * @param amount The amount of products.
     * @returns Either an array of comment reply business models or null.
     */
    async getProjects(amount:Number) : Promise<CarouselBusinessModel[]>{
        const [rows] = await pool.promise().execute<RowDataPacket[]>(`SELECT UNIX_TIMESTAMP(Project.createdAt) AS createdAt, Project.description, Project.name, Project.frontImagePath, User.username FROM PrintPath.Project INNER JOIN PrintPath.User ON Project.User_email = User.email WHERE Project.public = 1 ORDER BY Project.backers DESC LIMIT ?;` , [amount.toString()]);
        const carouselBusinessModels:CarouselBusinessModel[] = [];
        rows.forEach((row) => {
            const project:Projects = row as Projects;
             carouselBusinessModels.push(new CarouselBusinessModel(project.username, project.createdAt, project.description, project.name, project.frontImagePath));
        });
        return carouselBusinessModels;
    }
}