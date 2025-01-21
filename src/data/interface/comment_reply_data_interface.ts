import { CommentRepliesModel } from "../../business/model/comment_reply_business_model";
import { CommentRepliesDataModel } from "../model/comment_reply_data_model";
import { CommentRepliesCrudInterface } from "./comment_reply_crud_interface";

/**
 * @author Robin Walthuis
 */
export class CommentReplySQLCrud implements CommentRepliesCrudInterface {
  constructor(private commentRepliesDataModel: CommentRepliesDataModel) {}

  create(
    User_email: string,
    content: string,
    Comment_User_email: string,
    Comment_sentAt: number
  ): void {
    this.commentRepliesDataModel.placeReply(
      User_email,
      content,
      Comment_User_email,
      Comment_sentAt
    );
  }
  read(
    User_email: string,
    sentAt: number,
    limit: string,
    offset: string
  ): Promise<CommentRepliesModel[] | null> {
    return this.commentRepliesDataModel.getCommentReplies(
      User_email,
      sentAt,
      limit,
      offset
    );
  }
  update(): void {
    throw new Error("Method not implemented.");
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
