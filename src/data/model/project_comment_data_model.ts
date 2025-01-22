import { pool } from "../../util/database";
import {
  ProjectCommentData,
  ProjectCommentsModel,
} from "../../business/model/project_comment_business_model";
import { OkPacket, RowDataPacket } from "mysql2";
import { createCommentRepliesModels } from "./comment_reply_data_model";

/**
 * Creates project comment business models from comment data
 * @author Robin Walthuis
 * @param row The project comment data as received from the database
 * @returns An array of project comment business model objects
 */
function createProjectCommentsModel(
  row: ProjectCommentData
): ProjectCommentsModel {
  return new ProjectCommentsModel(
        row.content,
        +row.sentAt,
        row.username,
        row.profilePicturePath,
        row.isBacker == 1,
        row.User_email,
        row.replyAmount,
        row.replies !== null ? row.replies.map((reply) => createCommentRepliesModels(reply)) : null
  );
}

/**
 * The project comment data model class
 * @author Robin Walthuis
 */
export class ProjectCommentDataModel {
  /**
   * Requests project comments from the database
   * @author Robin Walthuis
   * @param username The name of the user who created the project
   * @param createdAt The timestamp at which the project was created
   * @param limit The limit of the amount of comments requested from the database
   * @param offset The offset of the comments in the database
   * @returns Either an array of project comment business model objects or null
   */
  public async getProjectComments(
    username: string,
    createdAt: number,
    limit: string,
    offset: string
  ): Promise<ProjectCommentsModel[] | null> {
    try {
      const [rows] = await pool.promise().execute<RowDataPacket[]>(
        `
SELECT 
    ProjectComment.content,
    UNIX_TIMESTAMP(ProjectComment.sentAt) AS sentAt,
    ProjectComment.User_email,
    User.username,
    User.profilePicturePath,
    (SELECT 
            JSON_ARRAYAGG(JSON_OBJECT('content',
                                content,
                                'sentAt',
                                UNIX_TIMESTAMP(sentAt),
                                'User_email',
                                email,
                                'username',
                                username,
                                'profilePicturePath',
                                profilePicturePath,
                                'isBacker',
                                isBacker))
        FROM
            (SELECT 
                ProjectReply.content,
                    ProjectReply.sentAt,
                    User.email,
                    User.username,
                    User.profilePicturePath,
                    (SELECT 
                            CASE
                                    WHEN Project.name IS NULL THEN FALSE
                                    ELSE TRUE
                                END
                        FROM
                            PrintPath.Order
                        INNER JOIN Order_has_ProjectTier ON PrintPath.Order.User_email = Order_has_ProjectTier.Order_User_email
                            AND PrintPath.Order.orderedAt = Order_has_ProjectTier.Order_orderedAt
                        INNER JOIN Project ON Order_has_ProjectTier.ProjectTier_Project_User_email = Project.User_email
                            AND Order_has_ProjectTier.ProjectTier_Project_createdAt = Project.createdAt
                        WHERE
                            ProjectReply.User_email = PrintPath.Order.User_email
                                AND ProjectComment.Project_User_email = Project.User_email
                                AND ProjectComment.Project_createdAt = Project.createdAt) AS isBacker
            FROM
                ProjectReply
            INNER JOIN User ON ProjectReply.User_email = User.email
            WHERE
                ProjectComment.User_email = ProjectReply.ProjectComment_User_email
                    AND ProjectComment.sentAt = ProjectReply.ProjectComment_sentAt
            ORDER BY ProjectReply.sentAt DESC
            LIMIT 2) AS ProjectReply) AS replies,
    (SELECT 
            COUNT(sentAt)
        FROM
            ProjectReply
        WHERE
            ProjectComment.User_email = ProjectReply.ProjectComment_User_email
                AND ProjectComment.sentAt = ProjectReply.ProjectComment_sentAt) AS replyAmount,
    (SELECT 
            CASE
                    WHEN Project.name IS NULL THEN FALSE
                    ELSE TRUE
                END
        FROM
            PrintPath.Order
                INNER JOIN
            Order_has_ProjectTier ON PrintPath.Order.User_email = Order_has_ProjectTier.Order_User_email
                AND PrintPath.Order.orderedAt = Order_has_ProjectTier.Order_orderedAt
                INNER JOIN
            Project ON Order_has_ProjectTier.ProjectTier_Project_User_email = Project.User_email
                AND Order_has_ProjectTier.ProjectTier_Project_createdAt = Project.createdAt
        WHERE
            ProjectComment.User_email = PrintPath.Order.User_email
                AND ProjectComment.Project_User_email = Project.User_email
                AND ProjectComment.Project_createdAt = Project.createdAt) AS isBacker
FROM
    PrintPath.ProjectComment
        INNER JOIN
    User ON ProjectComment.User_email = User.email
WHERE
    ProjectComment.Project_User_email = (SELECT email FROM PrintPath.User WHERE username = ?)
        AND ProjectComment.Project_createdAt = FROM_UNIXTIME(?)
ORDER BY ProjectComment.sentAt DESC
LIMIT ? OFFSET ?;
`,
        [username, createdAt, limit, offset]
      );
      return rows.map((row) => createProjectCommentsModel(row as ProjectCommentData))
    } catch (err) {
      console.log(err);
    }

    return null;
  }

  /**
   * Places a new comment in the database
   * @author Robin Walthuis
   * @param User_email The email of the user who wrote the comment
   * @param content The content of the comment
   * @param Project_username The username of the user who created the project
   * @param Project_createdAt The timestamp at which the project was created
   */
  public async placeComment(
    User_email: string,
    content: string,
    Project_username: string,
    Project_createdAt: number
  ): Promise<ProjectCommentsModel> {
    const sentAt = Math.floor(Date.now()/1000)
    const [rows] = await pool
      .promise()
      .query<RowDataPacket[]>(
        `INSERT INTO PrintPath.ProjectComment (User_email, content, sentAt, Project_User_email, Project_createdAt) VALUES (?, ?, FROM_UNIXTIME('${sentAt}'), (SELECT email FROM PrintPath.User WHERE username=?), FROM_UNIXTIME(?));
        SELECT 
    User.username,
    User.profilePicturePath,
    (SELECT 
            CASE
                    WHEN Project.name IS NULL THEN FALSE
                    ELSE TRUE
                END
        FROM
            PrintPath.Order
                INNER JOIN
            Order_has_ProjectTier ON PrintPath.Order.User_email = Order_has_ProjectTier.Order_User_email
                AND PrintPath.Order.orderedAt = Order_has_ProjectTier.Order_orderedAt
                INNER JOIN
            Project ON Order_has_ProjectTier.ProjectTier_Project_User_email = Project.User_email
                AND Order_has_ProjectTier.ProjectTier_Project_createdAt = Project.createdAt
        WHERE
            ProjectComment.User_email = PrintPath.Order.User_email
                AND ProjectComment.Project_User_email = Project.User_email
                AND ProjectComment.Project_createdAt = Project.createdAt) AS isBacker
FROM
    PrintPath.ProjectComment
        INNER JOIN
    User ON ProjectComment.User_email = User.email
WHERE
    ProjectComment.User_email = ?
        AND ProjectComment.sentAt = FROM_UNIXTIME('${sentAt}');`,
        [User_email, content, Project_username, Project_createdAt, User_email]
      );
      return createProjectCommentsModel(Object.assign(rows[1][0], {content: content, sentAt: sentAt, User_email: User_email, replyAmount: 0, replies: []}) as unknown as ProjectCommentData)
  }

  /**
   * Edits a comment in the database
   * @author Robin Walthuis
   * @param User_email The email of the user sending the request
   * @param sentAt The timestamp at which the comment was originally sent
   * @param content The new content of the comment
   */
  public editComment(
    User_email: string,
    sentAt: string,
    content: string
  ): void {
    void pool
      .promise()
      .execute<OkPacket>(
        "UPDATE PrintPath.ProjectComment SET ProjectComment.content = ? WHERE ProjectComment.User_email = ? AND ProjectComment.sentAt = FROM_UNIXTIME(?);",
        [content, User_email, sentAt]
      );
  }

  /**
   * Removes a comment in the database
   * @author Robin Walthuis
   * @param User_email The email of the user sending the request
   * @param sentAt The timestamp at which the comment was originally sent
   */
  public removeComment(User_email: string, sentAt: string): void {
    void pool
      .promise()
      .execute<OkPacket>(
        "DELETE FROM PrintPath.ProjectComment WHERE ProjectComment.User_email = ? AND ProjectComment.sentAt = FROM_UNIXTIME(?);",
        [User_email, sentAt]
      );
  }
}
