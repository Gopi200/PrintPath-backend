import { pool } from "../../util/database";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import {
  ProjectData,
  ProjectModel,
} from "../../business/model/project_business_model";

/**
 * Creates a project business model from project data
 * @author Robin Walthuis
 * @param projectData The project data as received from the database
 * @returns A project business model object
 */
function createProjectModel(projectData: ProjectData): ProjectModel {
  return new ProjectModel(
    projectData.name,
    +projectData.deadline,
    +projectData.goal,
    +projectData.raised,
    projectData.frontImagePath,
    projectData.projectPublic,
    projectData.story,
    projectData.backers,
    projectData.username,
    projectData.profilePicturePath,
    projectData.faq,
    projectData.updates,
    projectData.tiers,
    projectData.commentAmount
  );
}

/**
 * The project data model class
 * @author Robin Walthuis
 */
export class ProjectDataModel {
  /**
   * Edits a project in the database
   * @param User_email The email of the user creating the project
   * @param createdAt The timestamp at which the project was created
   * @param name The name of the project
   * @param description The description of the project
   * @param goal The goal of the project
   * @param deadline The deadline of the project
   * @param frontImagePath The path to the front image of the project
   * @author Robin Walthuis
   */
  public async updateProject(
    User_email: string,
    createdAt: number,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string
  ): Promise<void> {
    pool.promise().execute<ResultSetHeader>(
      `UPDATE PrintPath.Project
        SET name = ?, description = ?, deadline = FROM_UNIXTIME(?), goal = ?, frontImagePath = ? WHERE User_email = ? AND createdAt = FROM_UNIXTIME(?);`,
      [
        name,
        description,
        deadline.toString(),
        goal.toFixed(2),
        frontImagePath,
        User_email,
        createdAt,
      ]
    );
  }

  /**
   * Creates a project in the database
   * @param User_email The email of the user creating the project
   * @param name The name of the project
   * @param description The description of the project
   * @param goal The goal of the project
   * @param deadline The deadline of the project
   * @param frontImagePath The path to the front image of the project
   * @returns The timestamp at which the project was created
   * @author Robin Walthuis
   */
  public async createProject(
    User_email: string,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string
  ): Promise<number> {
    const createdAt = Math.floor(Date.now() / 1000);
    pool
      .promise()
      .execute<ResultSetHeader>(
        `INSERT INTO PrintPath.Project (name, User_email, description, deadline, goal, frontImagePath, createdAt) VALUES (?, ?, ?, FROM_UNIXTIME(?), ?, ?, FROM_UNIXTIME(${createdAt.toString()}));`,
        [
          name,
          User_email,
          description,
          deadline.toString(),
          goal.toFixed(2),
          frontImagePath,
        ]
      );
    return createdAt;
  }

  /**
   * Gets the project details from the database
   * @author Robin Walthuis
   * @param username The username of the user who created the project
   * @param createdAt The timestamp at which the project was created
   * @returns Either a project business model or null
   */
  public async getProjectDetails(
    username: string,
    createdAt: number
  ): Promise<ProjectModel | null> {
    try {
      const [rows] = await pool.promise().execute<RowDataPacket[]>(
        `
SELECT 
    Project.name,
    UNIX_TIMESTAMP(Project.deadline) AS deadline,
    Project.goal,
    Project.raised,
    Project.frontImagePath,
    Project.public AS projectPublic,
    Project.story,
    Project.backers,
    User.username,
    User.profilePicturePath,
    (SELECT 
            JSON_ARRAYAGG(JSON_OBJECT('name',
                                ProjectFaq.name,
                                'answer',
                                ProjectFaq.answer))
        FROM
            ProjectFaq
        WHERE
            Project.User_email = ProjectFaq.Project_User_email
                AND Project.createdAt = ProjectFaq.Project_createdAt) AS faq,
    (SELECT 
            JSON_ARRAYAGG(JSON_OBJECT('name',
                                ProjectUpdate.name,
                                'body',
                                ProjectUpdate.body))
        FROM
            ProjectUpdate
        WHERE
            Project.User_email = ProjectUpdate.Project_User_email
                AND Project.createdAt = ProjectUpdate.Project_createdAt) AS updates,
    (SELECT 
            JSON_ARRAYAGG(JSON_OBJECT('name',
                                ProjectTier.name,
                                'price',
                                ProjectTier.price,
                                'description',
                                ProjectTier.description,
                                'imagePath',
                                ProjectTier.imagePath,
                                'createdAt',
                                UNIX_TIMESTAMP(ProjectTier.createdAt),
                                'rewards',
                                (SELECT 
                                        JSON_ARRAYAGG(TierReward.name)
                                    FROM
                                        TierReward
                                    WHERE
                                        ProjectTier.createdAt = TierReward.ProjectTier_createdAt
                                            AND ProjectTier.Project_createdAt = TierReward.ProjectTier_Project_createdAt
                                            AND ProjectTier.Project_User_email = TierReward.ProjectTier_Project_User_email)))
        FROM
            ProjectTier
        WHERE
            Project.User_email = ProjectTier.Project_User_email
                AND Project.createdAt = ProjectTier.Project_createdAt) AS tiers,
(SELECT COUNT(sentAt)
    FROM ProjectComment
    WHERE
Project.User_email = ProjectComment.Project_User_email
                AND Project.createdAt = ProjectComment.Project_createdAt) AS commentAmount
FROM
    Project
        INNER JOIN
    User ON Project.User_email = User.email
WHERE
    User.username = ?
        AND Project.createdAt = FROM_UNIXTIME(?);
`,
        [username, createdAt]
      );
      return createProjectModel(rows[0] as ProjectData);
    } catch (err) {
      console.log(err);
    }

    return null;
  }
}
