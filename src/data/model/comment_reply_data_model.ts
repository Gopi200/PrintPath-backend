import { pool } from "../../util/database";
import {
  ReplyData,
  CommentRepliesModel,
} from "../../business/model/comment_reply_business_model";
import { OkPacket, RowDataPacket } from "mysql2";

/**
 * Creates comment reply business model objects from an array of reply data
 * @author Robin Walthuis
 * @param rows The data of the replies as returned from the database
 * @returns An array of comment reply business models
 */
export function createCommentRepliesModels(
  row: ReplyData
): CommentRepliesModel {
  return new CommentRepliesModel(
        row.content,
        +row.sentAt,
        row.username,
        row.profilePicturePath,
        row.isBacker == 1,
        row.User_email
      )
}

/**
 * The comment reply data model class
 * @author Robin Walthuis
 */
export class CommentRepliesDataModel {
  /**
   * Gets comment replies from the database
   * @author Robin Walthuis
   * @param User_email The email of the user who sent the parent comment
   * @param sentAt The timestamp at which the parent comment was sent
   * @param limit The limit to the amount of comment replies will be requested from the database
   * @param offset The offset of the comment replies in the database
   * @returns Either an array of comment reply business models or null
   */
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
ORDER BY ProjectReply.sentAt DESC
LIMIT ? OFFSET ?;
`,
        [User_email, sentAt, limit, offset]
      );
      return rows.map((row) => createCommentRepliesModels(row as ReplyData));
    } catch (err) {
      console.log(err);
    }

    return null;
  }

  /**
   * Places a comment reply in the database
   * @author Robin Walthuis
   * @param User_email The email of the user who sent the reply
   * @param content The content of the reply
   * @param Comment_User_email The email of the user who sent the parent comment
   * @param Comment_sentAt The timestamp at which the parent comment was sent
   */
  public async placeReply(
    User_email: string,
    content: string,
    Comment_User_email: string,
    Comment_sentAt: number
  ): Promise<CommentRepliesModel> {
    const sentAt = Math.floor(Date.now()/1000)
    const [rows] = await pool
      .promise()
      .query<RowDataPacket[0]>(
        `INSERT INTO PrintPath.ProjectReply (User_email, content, sentAt, ProjectComment_User_email, ProjectComment_sentAt) VALUES (?, ?, FROM_UNIXTIME('${sentAt}'), ?, FROM_UNIXTIME(?));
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
    ProjectReply.User_email = ?
        AND ProjectReply.sentAt = FROM_UNIXTIME('${sentAt}');`,
        [User_email, content, Comment_User_email, Comment_sentAt, User_email]
      );
      return createCommentRepliesModels(Object.assign(rows[1][0], {content: content, sentAt: sentAt, User_email:User_email}))
  }

  /**
   * Edits a reply in the database
   * @author Robin Walthuis
   * @param User_email The email of the user sending the request
   * @param sentAt The timestamp at which the reply was originally sent
   * @param content The new content of the reply
   */
  public editReply(User_email: string, sentAt: string, content: string): void {
    void pool
      .promise()
      .execute<OkPacket>(
        "UPDATE PrintPath.ProjectReply SET ProjectReply.content = ? WHERE ProjectReply.User_email = ? AND ProjectReply.sentAt = FROM_UNIXTIME(?);",
        [content, User_email, sentAt]
      );
  }

  /**
   * Removes a reply in the database
   * @author Robin Walthuis
   * @param User_email The email of the user sending the request
   * @param sentAt The timestamp at which the reply was originally sent
   */
  public removeReply(User_email: string, sentAt: string): void {
    void pool
      .promise()
      .execute<OkPacket>(
        "DELETE FROM PrintPath.ProjectReply WHERE ProjectReply.User_email = ? AND ProjectReply.sentAt = FROM_UNIXTIME(?);",
        [User_email, sentAt]
      );
  }
}
