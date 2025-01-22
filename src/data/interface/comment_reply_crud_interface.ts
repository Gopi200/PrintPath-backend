import { CommentRepliesModel } from "../../business/model/comment_reply_business_model";

/**
 * @author Robin Walthuis
 */
export interface CommentRepliesCrudInterface {
  create(
    User_email: string,
    content: string,
    Comment_User_email: string,
    Comment_createdAt: number
  ): Promise<CommentRepliesModel>;
  read(
    User_email: string,
    sentAt: number,
    limit: string,
    offset: string
  ): Promise<CommentRepliesModel[] | null>;
  update(User_email: string, sentAt: string, content: string): void;
  delete(User_email: string, sentAt: string): void;
}
