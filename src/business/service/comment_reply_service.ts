import { CommentReplySQLCrud } from "../../data/interface/comment_reply_data_interface";
import { CommentRepliesModel } from "../model/comment_reply_business_model";

/**
 * The comment reply business service class
 * @author Robin Walthuis
 */
export class CommentReplyBusinessService {
  /**
   * Creates an object of the comment reply business service class
   * @author Robin Walthuis
   * @param commentReplySQLCrud An object of the comment reply sql crud class
   */
  constructor(private commentReplySQLCrud: CommentReplySQLCrud) { }

  /**
   * Gets comment replies from the comment reply sql crud object
   * @author Robin Walthuis
   * @param User_email The email of the writer of the parent comment whose replies are being requested
   * @param sentAt The timestamp at which the parent comment was sent
   * @param limit The limit of the amount of replies requested from the database
   * @param offset The offset of the replies requested from the database
   * @returns Either an array of comment reply business model objects or null
   */
  public getCommentReplies(
    User_email: string,
    sentAt: number,
    limit: string,
    offset: string
  ): Promise<CommentRepliesModel[] | null> {
    return this.commentReplySQLCrud.read(User_email, sentAt, limit, offset);
  }

  /**
   * Places a reply on a comment
   * @author Robin Walthuis
   * @param User_email The email of the writer of the reply
   * @param content The content of the reply
   * @param Comment_User_email The email of the writer of the parent comment which is being replied to
   * @param Comment_sentAt The timestamp at which the parent comment was sent
   * @returns
   */
  public async placeReply(
    User_email: string,
    content: string,
    Comment_User_email: string,
    Comment_sentAt: number
  ): Promise<CommentRepliesModel | null> {
    if (content.length > 300) {
      return null;
    } else {
      return this.commentReplySQLCrud.create(
        User_email,
        content,
        Comment_User_email,
        Comment_sentAt
      );
    }
  }

  /**
   * Edits a reply on a comment
   * @author Robin Walthuis
   * @param User_email The email of the user sending the request
   * @param sentAt The timestamp at which the reply was originally sent
   * @param content The new content of the reply
   */
  public editReply(User_email: string, sentAt: string, content: string): void {
    this.commentReplySQLCrud.update(User_email, sentAt, content);
  }

  /**
   * Removes a reply on a comment
   * @author Robin Walthuis
   * @param User_email The email of the user sending the request
   * @param sentAt The timestamp at which the reply was originally sent
   */
  public removeReply(User_email: string, sentAt: string) {
    this.commentReplySQLCrud.delete(User_email, sentAt);
  }
}
