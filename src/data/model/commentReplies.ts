import { pool } from "../../util/database";
import {
  ReplyData,
  CommentRepliesModel,
} from "../../business/model/commentReplies";
import { OkPacket, RowDataPacket } from "mysql2";

function createCommentRepliesModels(rows: ReplyData[]) {
  return rows.map(
    (row) =>
      new CommentRepliesModel(
        row.content,
        +row.sentAt,
        row.username,
        row.profilePicturePath,
        row.isBacker,
        row.User_email
      )
  );
}

export class CommentRepliesDataModel {
  public async getCommentReplies(
    User_email: string,
    sentAt: number,
    limit: string,
    offset: string
  ): Promise<CommentRepliesModel[] | null> {
    try {
      const [rows] = await pool.promise().execute<RowDataPacket[]>(
        `
SELECT 
    ProjectReply.content,
    UNIX_TIMESTAMP(ProjectReply.sentAt) AS sentAt,
    ProjectReply.User_email,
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
                INNER JOIN
            ProjectComment ON ProjectReply.ProjectComment_User_email = ProjectComment.User_email
                AND ProjectReply.ProjectComment_sentAt = ProjectComment.sentAt
        WHERE
            ProjectReply.User_email = PrintPath.Order.User_email
                AND ProjectComment.Project_User_email = Project.User_email
                AND ProjectComment.Project_createdAt = Project.createdAt) AS isBacker
FROM
    ProjectReply
        INNER JOIN
    User ON ProjectReply.User_email = User.email
WHERE
    ProjectReply.ProjectComment_User_email = ?
        AND ProjectReply.ProjectComment_sentAt = FROM_UNIXTIME(?)
ORDER BY ProjectReply.sentAt
LIMIT ? OFFSET ?;
`,
        [User_email, sentAt, limit, offset]
      );
      return createCommentRepliesModels(rows as ReplyData[]);
    } catch (err) {
      console.log(err);
    }

    return null;
  }

  public async placeReply(
    User_email: string,
    content: string,
    Comment_User_email: string,
    Comment_sentAt: number
  ) {
    pool
      .promise()
      .execute<OkPacket>(
        "INSERT INTO `PrintPath`.`ProjectReply` (`User_email`, `content`, `ProjectComment_User_email`, `ProjectComment_sentAt`) VALUES (?, ?, ?, FROM_UNIXTIME(?));",
        [User_email, content, Comment_User_email, Comment_sentAt]
      );
  }

  public async editReply(
    User_email: string,
    sentAt: string,
    content: string
  ): Promise<void> {
    pool
      .promise()
      .execute<OkPacket>(
        "UPDATE PrintPath.ProjectReply SET ProjectReply.content = ? WHERE ProjectReply.User_email = ? AND ProjectReply.sentAt = FROM_UNIXTIME(?);",
        [content, User_email, sentAt]
      );
  }

  public async removeReply(
    User_email: string,
    sentAt: string
  ): Promise<void> {
    pool
      .promise()
      .execute<OkPacket>(
        "DELETE FROM PrintPath.ProjectReply WHERE ProjectReply.User_email = ? AND ProjectReply.sentAt = FROM_UNIXTIME(?);",
        [User_email, sentAt]
      );
  }
}
