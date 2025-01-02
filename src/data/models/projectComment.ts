import { pool } from "../../util/database";
import {
  ProjectCommentData,
  ProjectCommentsModel,
} from "../../business/model/projectComment";
import { OkPacket, RowDataPacket } from "mysql2";

function createProjectCommentsModels(rows: ProjectCommentData[]) {
  return rows.map(
    (row) =>
      new ProjectCommentsModel(
        row.content,
        +row.sentAt,
        row.username,
        row.profilePicturePath,
        row.isBacker,
        row.User_email,
        row.replyAmount,
        row.replies
      )
  );
}

export class ProjectCommentDataModel {
  public async getProjectComments(
    username: string,
    createdAt: number,
    limit: string,
    offset: string
  ): Promise<ProjectCommentsModel[] | null> {
    try {
      let [rows] = await pool.promise().execute<RowDataPacket[]>(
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
            ORDER BY ProjectReply.sentAt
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
ORDER BY ProjectComment.sentAt
LIMIT ? OFFSET ?;
`,
        [username, createdAt, limit, offset]
      );
      return createProjectCommentsModels(rows as ProjectCommentData[]);
    } catch (err) {
      console.log(err);
    }

    return null;
  }

  public async placeComment(
    User_email: string,
    content: string,
    Project_User_email: string,
    Project_createdAt: number
  ): Promise<void> {
    pool
      .promise()
      .execute<OkPacket>(
        "INSERT INTO `PrintPath`.`ProjectComment` (`User_email`, `content`, `Project_User_email`, `Project_createdAt`) VALUES (?, ?, ?, FROM_UNIXTIME(?));",
        [User_email, content, Project_User_email, Project_createdAt]
      );
  }

  public async editComment(
    User_email: string,
    sentAt: string,
    content: string
  ): Promise<void> {
    pool
      .promise()
      .execute<OkPacket>(
        "UPDATE PrintPath.ProjectComment SET ProjectComment.content = ? WHERE ProjectComment.User_email = ? AND ProjectComment.sentAt = FROM_UNIXTIME(?);",
        [content, User_email, sentAt]
      );
  }

  public async removeComment(
    User_email: string,
    sentAt: string
  ): Promise<void> {
    pool
      .promise()
      .execute<OkPacket>(
        "DELETE FROM PrintPath.ProjectComment WHERE ProjectComment.User_email = ? AND ProjectComment.sentAt = FROM_UNIXTIME(?);",
        [User_email, sentAt]
      );
  }
}
